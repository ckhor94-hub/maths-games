/* Playgrounds live session tracking (prototype only).
   Active only when ?session=<code> is in the student link. No session = nothing sent.
   Writes to Calvin's existing Firebase Realtime Database (maths-quiz-game project)
   under game-sessions/playgrounds/<code>/<studentId> via REST. No SDK, no apiKey needed.
   Reads the prototype progress save (playgrounds-proto-<topic>-<difficulty>-v1:
   {done:{...}, xp, badges}). A baseline is taken when the session first loads so
   progress from before the session is not credited; board shows session XP/missions. */
(function(){
  var params=new URLSearchParams(location.search);
  var session=(params.get('session')||'').trim();
  if(!/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(session)) return;
  var DB='https://maths-quiz-game-2fc9f-default-rtdb.asia-southeast1.firebasedatabase.app';
  var slug=(params.get('topic')||'percentages').toLowerCase().replace(/[^a-z0-9-]/g,'')||'percentages';
  var diff=['auto','easy','medium','hard'].indexOf(params.get('difficulty'))>=0?params.get('difficulty'):'auto';
  var saveKey='playgrounds-proto-'+slug+'-'+diff+'-v1';
  function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  var nameKey='playgrounds_session_name_'+session, idKey='playgrounds_session_id_'+session,
      baseKey='playgrounds_session_base_'+session+'_'+slug+'_'+diff;
  var studentId=lsGet(idKey);
  if(!studentId){studentId='s'+Math.random().toString(36).slice(2,10)+Date.now().toString(36);lsSet(idKey,studentId);}
  function readSave(){
    try{var s=JSON.parse(lsGet(saveKey)||'null');
      if(s&&typeof s==='object') return {
        xp:(typeof s.xp==='number'&&isFinite(s.xp)&&s.xp>0)?s.xp:0,
        missions:(s.done&&typeof s.done==='object')?Object.keys(s.done).filter(function(k){return s.done[k]===true;}).length:0,
        badges:(s.badges&&typeof s.badges==='object')?Object.keys(s.badges).filter(function(k){return s.badges[k]===true;}).length:0};
    }catch(e){}
    return {xp:0,missions:0,badges:0};
  }
  var base=null;
  try{base=JSON.parse(lsGet(baseKey)||'null');}catch(e){}
  if(!base||typeof base.xp!=='number'){base=readSave();lsSet(baseKey,JSON.stringify(base));}
  var name=lsGet(nameKey)||'', lastSent='', sending=false, cur={xp:0,missions:0,badges:0};
  function detect(){
    var s=readSave();
    cur={xp:Math.max(0,s.xp-base.xp),missions:Math.max(0,s.missions-base.missions),
         badges:Math.max(0,s.badges-base.badges),totalXp:s.xp};
  }
  function payload(){
    return {name:name,game:'playgrounds',xp:cur.xp,missionsDone:cur.missions,
      badges:cur.badges,totalXp:cur.totalXp,topic:slug,difficulty:diff,updatedAt:Date.now()};
  }
  function send(force){
    if(!name||sending) return;
    detect();
    var p=payload();
    var sig=JSON.stringify([p.name,p.xp,p.missionsDone,p.badges,p.topic]);
    if(!force&&sig===lastSent) return;
    sending=true;
    fetch(DB+'/game-sessions/playgrounds/'+encodeURIComponent(session)+'/'+encodeURIComponent(studentId)+'.json',
      {method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)})
      .then(function(r){ if(r.ok) lastSent=sig; })
      .catch(function(){})
      .finally(function(){sending=false;});
  }
  function badge(){
    var el=document.getElementById('playgrounds-session-badge');
    if(!el){el=document.createElement('div');el.id='playgrounds-session-badge';
      el.style.cssText='position:fixed;left:8px;bottom:8px;z-index:9999;background:rgba(0,0,0,.75);color:#ffffff;'+
        'font:600 13px system-ui,sans-serif;padding:6px 10px;border-radius:8px;pointer-events:none';
      document.body.appendChild(el);}
    el.textContent=name+' · '+session+' · '+cur.xp+' XP · '+cur.missions+' missions';
  }
  function askName(){
    var wrap=document.createElement('div');
    wrap.style.cssText='position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;padding:16px';
    wrap.innerHTML='<div style="background:#ffffff;border-radius:12px;padding:24px;max-width:420px;width:100%;text-align:center;color:#111111;font-family:system-ui,sans-serif">'
      +'<h2 style="margin:0 0 8px">Playgrounds — class session '+session.replace(/[<>&"]/g,'')+'</h2>'
      +'<p style="margin:0 0 16px">Type your name so your teacher can see your XP and missions live.</p>'
      +'<input id="playgrounds-session-name" maxlength="40" autocomplete="off" placeholder="Your name" '
      +'style="width:100%;box-sizing:border-box;padding:12px;font-size:18px;text-align:center;border-radius:8px;border:2px solid #111111">'
      +'<button id="playgrounds-session-go" style="margin-top:14px;padding:12px 28px;font-size:18px;font-weight:700;border-radius:8px;border:0;background:#111111;color:#ffffff;cursor:pointer">Join session</button></div>';
    document.body.appendChild(wrap);
    var input=wrap.querySelector('#playgrounds-session-name');
    function go(){
      var v=(input.value||'').trim().slice(0,40);
      if(!v){input.focus();return;}
      name=v;lsSet(nameKey,name);wrap.remove();detect();badge();send(true);
    }
    wrap.querySelector('#playgrounds-session-go').addEventListener('click',go);
    input.addEventListener('keydown',function(e){if(e.key==='Enter')go();});
    setTimeout(function(){input.focus();},50);
  }
  function start(){
    detect();
    if(name){badge();send(true);}else{askName();}
    setInterval(function(){detect();if(name){badge();send(false);}},1000);
    setInterval(function(){send(true);},30000);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
