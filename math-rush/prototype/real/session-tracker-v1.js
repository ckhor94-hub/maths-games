/* Math Rush live session tracking (prototype only).
   Active only when ?session=<code> is in the student link. No session = nothing sent.
   Writes to Calvin's existing Firebase Realtime Database (maths-quiz-game project)
   under game-sessions/math-rush/<code>/<studentId> via REST. No SDK, no apiKey needed.
   Reads the game's own HUD (#score = correct, #solved = answered, #streak);
   peaks are kept so replaying a round never lowers the board numbers. */
(function(){
  var params=new URLSearchParams(location.search);
  var session=(params.get('session')||'').trim();
  if(!/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(session)) return;
  var DB='https://maths-quiz-game-2fc9f-default-rtdb.asia-southeast1.firebasedatabase.app';
  function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  var nameKey='mathrush_session_name_'+session, idKey='mathrush_session_id_'+session,
      peakKey='mathrush_session_peak_'+session;
  var studentId=lsGet(idKey);
  if(!studentId){studentId='s'+Math.random().toString(36).slice(2,10)+Date.now().toString(36);lsSet(idKey,studentId);}
  var peak={correct:0,answered:0,bestStreak:0};
  try{var p=JSON.parse(lsGet(peakKey)||'{}');
    peak.correct=p.correct|0;peak.answered=p.answered|0;peak.bestStreak=p.bestStreak|0;}catch(e){}
  var name=lsGet(nameKey)||'', streak=0, lastSent='', sending=false;
  function num(id){var el=document.getElementById(id);
    var n=el?parseInt(String(el.textContent).replace(/[^0-9-]/g,''),10):0;
    return isFinite(n)&&n>0?n:0;}
  function detect(){
    peak.correct=Math.max(peak.correct,num('score'));
    peak.answered=Math.max(peak.answered,num('solved'));
    streak=num('streak');
    peak.bestStreak=Math.max(peak.bestStreak,streak);
    lsSet(peakKey,JSON.stringify(peak));
  }
  function payload(){
    return {name:name,game:'math-rush',score:peak.correct,correct:peak.correct,
      answered:peak.answered,streak:streak,bestStreak:peak.bestStreak,
      topic:params.get('topic')||null,difficulty:params.get('difficulty')||null,
      updatedAt:Date.now()};
  }
  function send(force){
    if(!name||sending) return;
    detect();
    var p=payload();
    var sig=JSON.stringify([p.name,p.score,p.answered,p.streak,p.bestStreak,p.topic]);
    if(!force&&sig===lastSent) return;
    sending=true;
    fetch(DB+'/game-sessions/math-rush/'+encodeURIComponent(session)+'/'+encodeURIComponent(studentId)+'.json',
      {method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)})
      .then(function(r){ if(r.ok) lastSent=sig; })
      .catch(function(){})
      .finally(function(){sending=false;});
  }
  function badge(){
    var el=document.getElementById('mathrush-session-badge');
    if(!el){el=document.createElement('div');el.id='mathrush-session-badge';
      el.style.cssText='position:fixed;left:8px;bottom:8px;z-index:9999;background:rgba(0,0,0,.75);color:#ffffff;'+
        'font:600 13px system-ui,sans-serif;padding:6px 10px;border-radius:8px;pointer-events:none';
      document.body.appendChild(el);}
    el.textContent=name+' · '+session+' · Score '+peak.correct+' · Answered '+peak.answered;
  }
  function askName(){
    var wrap=document.createElement('div');
    wrap.style.cssText='position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;padding:16px';
    wrap.innerHTML='<div style="background:#ffffff;border-radius:12px;padding:24px;max-width:420px;width:100%;text-align:center;color:#111111;font-family:system-ui,sans-serif">'
      +'<h2 style="margin:0 0 8px">Math Rush — class session '+session.replace(/[<>&"]/g,'')+'</h2>'
      +'<p style="margin:0 0 16px">Type your name so your teacher can see your score live.</p>'
      +'<input id="mathrush-session-name" maxlength="40" autocomplete="off" placeholder="Your name" '
      +'style="width:100%;box-sizing:border-box;padding:12px;font-size:18px;text-align:center;border-radius:8px;border:2px solid #111111">'
      +'<button id="mathrush-session-go" style="margin-top:14px;padding:12px 28px;font-size:18px;font-weight:700;border-radius:8px;border:0;background:#111111;color:#ffffff;cursor:pointer">Join session</button></div>';
    document.body.appendChild(wrap);
    var input=wrap.querySelector('#mathrush-session-name');
    function go(){
      var v=(input.value||'').trim().slice(0,40);
      if(!v){input.focus();return;}
      name=v;lsSet(nameKey,name);wrap.remove();badge();send(true);
    }
    wrap.querySelector('#mathrush-session-go').addEventListener('click',go);
    input.addEventListener('keydown',function(e){if(e.key==='Enter')go();});
    setTimeout(function(){input.focus();},50);
  }
  function start(){
    if(name){badge();send(true);}else{askName();}
    setInterval(function(){detect();if(name){badge();send(false);}},1000);
    setInterval(function(){send(true);},30000);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
