/* Broken Calculators live session tracking (prototype only).
   Active only when ?session=<code> is in the student link. No session = nothing sent,
   and no name is asked. Writes to Calvin's existing Firebase Realtime Database
   (maths-quiz-game project) under game-sessions/broken-calculators/<code>/<studentId>
   via REST. No SDK, no apiKey needed. Reads window.__bcProtoState from app-proto1.js:
   puzzlesSolved (3-star puzzles), solutionsFound, attempts (= presses), topic. */
(function(){
  var params=new URLSearchParams(location.search);
  var session=(params.get('session')||'').trim();
  if(!/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(session)) return;
  var DB='https://maths-quiz-game-2fc9f-default-rtdb.asia-southeast1.firebasedatabase.app';
  function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  var nameKey='brokencalc_session_name_'+session, idKey='brokencalc_session_id_'+session;
  var studentId=lsGet(idKey);
  if(!studentId){studentId='s'+Math.random().toString(36).slice(2,10)+Date.now().toString(36);lsSet(idKey,studentId);}
  var name=lsGet(nameKey)||'', lastSent='', sending=false;
  function cur(){
    var s=window.__bcProtoState||{};
    return {puzzlesSolved:s.puzzlesSolved|0,solutionsFound:s.solutionsFound|0,
      attempts:s.attempts|0,currentPuzzle:s.currentPuzzle|0,totalPuzzles:s.totalPuzzles|0,
      topic:s.topic||params.get('topic')||null,difficulty:s.difficulty||params.get('difficulty')||null};
  }
  function payload(){
    var c=cur();
    return {name:name,game:'broken-calculators',puzzlesSolved:c.puzzlesSolved,
      solutionsFound:c.solutionsFound,attempts:c.attempts,currentPuzzle:c.currentPuzzle,
      totalPuzzles:c.totalPuzzles,topic:c.topic,difficulty:c.difficulty,updatedAt:Date.now()};
  }
  function send(force){
    if(!name||sending) return;
    var p=payload();
    var sig=JSON.stringify([p.name,p.puzzlesSolved,p.solutionsFound,p.attempts,p.currentPuzzle,p.topic]);
    if(!force&&sig===lastSent) return;
    sending=true;
    fetch(DB+'/game-sessions/broken-calculators/'+encodeURIComponent(session)+'/'+encodeURIComponent(studentId)+'.json',
      {method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)})
      .then(function(r){ if(r.ok){lastSent=sig;window.__bcTrackerError=null;} else {window.__bcTrackerError=r.status; badge();} })
      .catch(function(){})
      .finally(function(){sending=false;});
  }
  function badge(){
    var el=document.getElementById('brokencalc-session-badge');
    if(!el){el=document.createElement('div');el.id='brokencalc-session-badge';
      el.style.cssText='position:fixed;left:8px;bottom:8px;z-index:9999;background:rgba(0,0,0,.75);color:#ffffff;'+
        'font:600 13px system-ui,sans-serif;padding:6px 10px;border-radius:8px;pointer-events:none';
      document.body.appendChild(el);}
    var c=cur();
    el.textContent=name+' · '+session+' · Solved '+c.puzzlesSolved+' · Attempts '+c.attempts+(window.__bcTrackerError?' · ⚠ board connection problem ('+window.__bcTrackerError+')':'');
  }
  function askName(){
    var wrap=document.createElement('div');
    wrap.style.cssText='position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;padding:16px';
    wrap.innerHTML='<div style="background:#ffffff;border-radius:12px;padding:24px;max-width:420px;width:100%;text-align:center;color:#111111;font-family:system-ui,sans-serif">'
      +'<h2 style="margin:0 0 8px">Broken Calculators — class session '+session.replace(/[<>&"]/g,'')+'</h2>'
      +'<p style="margin:0 0 16px">Type your name so your teacher can see your puzzles live.</p>'
      +'<input id="brokencalc-session-name" maxlength="40" autocomplete="off" placeholder="Your name" '
      +'style="width:100%;box-sizing:border-box;padding:12px;font-size:18px;text-align:center;border-radius:8px;border:2px solid #111111">'
      +'<button id="brokencalc-session-go" style="margin-top:14px;padding:12px 28px;font-size:18px;font-weight:700;border-radius:8px;border:0;background:#111111;color:#ffffff;cursor:pointer">Join session</button></div>';
    document.body.appendChild(wrap);
    var input=wrap.querySelector('#brokencalc-session-name');
    function go(){
      var v=(input.value||'').trim().slice(0,40);
      if(!v){input.focus();return;}
      name=v;lsSet(nameKey,name);wrap.remove();badge();send(true);
    }
    wrap.querySelector('#brokencalc-session-go').addEventListener('click',go);
    input.addEventListener('keydown',function(e){if(e.key==='Enter')go();});
    setTimeout(function(){input.focus();},50);
  }
  function start(){
    if(name){badge();send(true);}else{askName();}
    setInterval(function(){if(name){badge();send(false);}},1000);
    setInterval(function(){send(true);},30000);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
