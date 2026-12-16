#!/usr/bin/env python3
"""Re-wrap Algebrawl question prose (Muse, 15 Dec 2026).

Sentences start on a new line when they would wrap, no lone word is left
on the last line, and numbers stay with their units. Tables, data lists
and other structural lines keep their own lines. Only line breaks move:
wording, options and correct answers are unchanged, and any question
whose visible text would change is left untouched and reported.
"""
import json, re, pathlib, sys

MAXW = 50

def split_segments(latex):
    """Split on \\\\ at environment depth 0."""
    segs, cur, i, depth = [], '', 0, 0
    while i < len(latex):
        if latex.startswith(r'\begin{', i): depth += 1
        if latex.startswith(r'\end{', i): depth -= 1
        if depth == 0 and latex.startswith('\\\\', i):
            segs.append(cur); cur = ''; i += 2
            while i < len(latex) and latex[i] == ' ': i += 1
            continue
        cur += latex[i]; i += 1
    if cur.strip(): segs.append(cur)
    return [s.strip() for s in segs if s.strip()]

def tokenise(seg):
    """Return list of (kind, latex, visible) word tokens. kind: 'text' or 'maths'."""
    tokens = []
    i = 0
    while i < len(seg):
        m = re.match(r'\\text\{', seg[i:])
        if m:
            j = i + m.end(); depth = 1; start = j
            while j < len(seg) and depth:
                if seg[j] == '{': depth += 1
                elif seg[j] == '}': depth -= 1
                j += 1
            content = seg[start:j-1]
            for w in content.split(' '):
                if w: tokens.append(('text', w, w))
            i = j
        elif seg[i] == ' ':
            i += 1
        else:
            # maths chunk until next \text{ or space at depth 0
            j = i; depth = 0
            while j < len(seg):
                if seg[j] == '\\' and j + 1 < len(seg) and not seg.startswith(r'\text{', j):
                    j += 2; continue
                if seg.startswith(r'\text{', j) and depth == 0: break
                if seg[j] in '{([': depth += 1
                elif seg[j] in '})]': depth -= 1
                elif seg[j] == ' ' and depth == 0: break
                j += 1
            chunk = seg[i:j]
            if chunk:
                vis = re.sub(r'\\[a-zA-Z]+', '', chunk).replace('{','').replace('}','').replace('\\','')
                tokens.append(('maths', chunk, vis or chunk))
            i = j
    return tokens

def is_structural(seg, tokens):
    if r'\begin{' in seg: return True
    words = [t for t in tokens if t[0] == 'text' and re.search(r'[A-Za-z]{2,}', t[2])]
    # data list / expression line: few real words
    if len(words) <= 1 and len(tokens) >= 2: return True
    if len(words) == 0: return True
    return False

UNITS = {'°C','h','min','s','m','cm','mm','km','kg','g','L','mL','seconds','minutes','hours','students','people','dollars','cents','litres','metres','degrees'}

def width(tok):
    return max(1, len(tok[2]))

def visible(latex):
    toks = []
    for seg in split_segments(latex):
        toks.extend(t[2] for t in tokenise(seg))
    return re.sub(r'\s+', ' ', ' '.join(toks)).strip()

def sentence_ends(tokens):
    ends = set()
    for idx, tok in enumerate(tokens):
        if re.search(r'[.?!]$', tok[2]) and idx + 1 < len(tokens):
            nv = tokens[idx+1][2]
            if re.match(r'[A-Z]', nv):
                ends.add(idx)
    return ends

def wrap_para(tokens):
    n = len(tokens)
    if n == 0: return []
    ends = sentence_ends(tokens)
    # Sentence spans and widths (Claude, 15 Dec 2026, from Muse's stage 4 test:
    # a sentence that fits on one line should not be split over two).
    tw = [max(1, len(re.sub(r'\\[a-zA-Z]+', '°', t[2]).replace('{','').replace('}',''))) for t in tokens]
    sid, cur = [], 0
    for idx in range(n):
        sid.append(cur)
        if idx in ends: cur += 1
    swidth = {}
    for idx in range(n):
        swidth[sid[idx]] = swidth.get(sid[idx], -1) + tw[idx] + 1
    INF = float('inf')
    dp = [INF]*(n+1); nxt = [None]*(n+1); dp[n] = 0
    for i in range(n-1, -1, -1):
        w = 0
        for j in range(i, n):
            w += max(1, len(re.sub(r'\\[a-zA-Z]+', '°', tokens[j][2]).replace('{','').replace('}',''))) + (1 if j > i else 0)
            if w > MAXW and j > i: break
            last = (j == n-1)
            cost = 0 if last else (MAXW - w) ** 2
            if last and i > 0:
                if j == i: cost += 100000          # lone word last line
                elif w < 14: cost += 5000          # very short last line
            if not last and w < 18: cost += 3000   # stubby mid line
            # sentence starts mid-line and wraps past this line
            for b in range(i, j):
                if b in ends:
                    # does that sentence finish within this line?
                    if not any(b2 in ends for b2 in range(b+1, j+1)) and not last:
                        cost += 30000
            # a line that continues a wrapped sentence should not start a new
            # sentence partway along (Claude, 16 Dec 2026)
            if i > 0 and (i-1) not in ends and any(b in ends for b in range(i, j)):
                cost += 15000
            if not last and sid[j] == sid[j+1] and swidth[sid[j]] <= MAXW:
                cost += 25000                      # splits a sentence that fits on one line
            if not last:
                endvis = tokens[j][2].rstrip('.,')
                nextvis = tokens[j+1][2].strip('.,?!')
                if nextvis in UNITS and re.search(r'\d$', endvis): cost += 20000
                if re.search(r'\([^)]*,$', tokens[j][2]): cost += 20000   # keeps a coordinate like (3, 1) together (16 Dec)
                if tokens[j+1][2] in ('.', '?', '!', ',') or tokens[j+1][2].startswith('°') or 'textdegree' in tokens[j+1][1]: cost += 20000
            total = cost + dp[j+1]
            if total < dp[i]:
                dp[i] = total; nxt[i] = j+1
    lines = []; i = 0
    while i < n:
        j = nxt[i] or n
        lines.append(tokens[i:j]); i = j
    return lines

def render_line(tokens):
    # Build latex: text runs in \text{}, maths bare; spaces between tokens
    # except before punctuation and after opening bracket/hyphen joins.
    parts = []  # (kind, latex)
    for idx, (kind, latex, vis) in enumerate(tokens):
        space = idx > 0 and vis not in ('.', '?', '!', ',', ')', '-axis', '-axis,') 
        if parts and parts[-1][0] == kind == 'text':
            parts[-1] = ('text', parts[-1][1] + (' ' if space else '') + latex)
        else:
            parts.append((kind, (' ' if space else '') + latex))
            if space and kind == 'maths' and parts[-2][0] == 'text' if len(parts) > 1 else False:
                parts[-2] = ('text', parts[-2][1] + ' ')
    out = ''
    for kind, latex in parts:
        out += r'\text{' + latex + '}' if kind == 'text' else latex
    return out.strip()

def rewrap(latex):
    segs = split_segments(latex)
    out_lines, para = [], []
    def flush():
        nonlocal para
        if para:
            for line in wrap_para(para):
                out_lines.append(render_line(line))
            para = []
    for seg in segs:
        toks = tokenise(seg)
        # a line that carries on a sentence left unfinished on the line before
        # is prose, not a data line (Claude, 16 Dec 2026)
        cont = para and r'\begin{' not in seg and not re.search(r'[.?!:]$', para[-1][2])
        if is_structural(seg, toks) and not cont:
            flush(); out_lines.append(seg)
        else:
            para.extend(toks)
    flush()
    return '\\\\ '.join(out_lines)

if __name__ == '__main__':
    # Usage: python3 rewrap-questions.py <topics-dir> [glob]
    # Re-wraps question prose in place. Wording/options/answers unchanged;
    # a question is left untouched if its visible text would change.
    src = pathlib.Path(sys.argv[1])
    pattern = sys.argv[2] if len(sys.argv) > 2 else '*.json'
    total = changed = bad = 0
    for f in sorted(src.glob(pattern)):
        d = json.loads(f.read_text())
        for q in d['questions']:
            total += 1
            old = q.get('latex') or ''
            if not old: continue
            new = rewrap(old)
            if visible(old) != visible(new):
                bad += 1
                print('KEPT OLD (visible text would change)', q['id'])
                continue
            if new != old:
                changed += 1; q['latex'] = new
        f.write_text(json.dumps(d, ensure_ascii=False, indent=2) + '\n')
    print(f'questions {total} changed {changed} kept-old {bad}')
