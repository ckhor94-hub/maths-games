import { saveKey } from "./assets/topic-scope-v17.js?v=17";

/* Algebrawl live boss tracking v3 (prototype only).
   Boss ticks are peaks: they only ever turn on, never off. Switching topic in
   the same session (or a stale tab) must not wipe ticks already earned, so
   local peaks, per-topic peak snapshots and the record already on Firebase
   are all merged (OR) before every write.
   Active only when ?session=<code> is in the student link. No session = nothing sent.
   Writes to Calvin's existing Firebase Realtime Database (maths-quiz-game project)
   under algebrawl-sessions/<code>/<studentId> via REST. No SDK, no apiKey needed for RTDB REST. */
(function(){
  var params=new URLSearchParams(location.search);
  var session=(params.get('session')||'').trim();
  if(!/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(session)) return;
  var DB='https://maths-quiz-game-2fc9f-default-rtdb.asia-southeast1.firebasedatabase.app';
  var BOSSES=[{id:'gauss',name:'Carl Gauss',short:'Gauss'},{id:'newton',name:'Isaac Newton',short:'Newton'},{id:'fibonacci',name:'Leonardo Fibonacci',short:'Fibonacci'}];
  function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  var nameKey='algebrawl_session_name_'+session, idKey='algebrawl_session_id_'+session,
      defKey='algebrawl_session_defeated_'+session, startKey='algebrawl_session_started_'+session,
      byTopicKey='algebrawl_session_defeated_by_topic_'+session,
      atKey='algebrawl_session_defeated_at_'+session;
  var topic=((params.get('topic')||'default').trim()||'default').replace(/[^A-Za-z0-9_-]/g,'-');
  var started=Number(lsGet(startKey)||0);
  if(!started){started=Date.now();lsSet(startKey,String(started));}
  var studentId=lsGet(idKey);
  if(!studentId){studentId='s'+Math.random().toString(36).slice(2,10)+Date.now().toString(36);lsSet(idKey,studentId);}
  var defeated={gauss:false,newton:false,fibonacci:false};
  try{var savedDef=JSON.parse(lsGet(defKey)||'{}');BOSSES.forEach(function(b){defeated[b.id]=!!savedDef[b.id]});}catch(e){}
  var byTopic={};
  try{var savedBy=JSON.parse(lsGet(byTopicKey)||'{}');if(savedBy&&typeof savedBy==='object')byTopic=savedBy;}catch(e){}
  function mergePeaks(src){
    if(!src||typeof src!=='object') return;
    BOSSES.forEach(function(b){ if(src[b.id]) defeated[b.id]=true; });
  }
  function mergeByTopic(src){
    if(!src||typeof src!=='object') return;
    Object.keys(src).forEach(function(k){
      if(!byTopic[k]) byTopic[k]={gauss:false,newton:false,fibonacci:false};
      BOSSES.forEach(function(b){ if(src[k]&&src[k][b.id]){byTopic[k][b.id]=true;defeated[b.id]=true;} });
    });
  }
  mergeByTopic(byTopic);
  var defeatedAt={};
  try{var savedAt=JSON.parse(lsGet(atKey)||'{}');BOSSES.forEach(function(b){if(savedAt[b.id])defeatedAt[b.id]=Number(savedAt[b.id]);});}catch(e){}
  function stamp(id){ if(!defeatedAt[id]) defeatedAt[id]=Date.now(); }
  function mergeAt(src){ if(!src||typeof src!=='object')return;
    BOSSES.forEach(function(b){ var t=Number(src[b.id]||0); if(t&&(!defeatedAt[b.id]||t<defeatedAt[b.id])) defeatedAt[b.id]=t; }); }
  var name=lsGet(nameKey)||'';
  var currentBoss=null, lastSent='', sending=false;
  function bossFromText(text){
    if(!text) return null;
    for(var i=0;i<BOSSES.length;i++){ if(text.indexOf(BOSSES[i].name)>=0||text.indexOf(BOSSES[i].short)>=0) return BOSSES[i].id; }
    return null;
  }
  function detect(){
    var text=(document.body&&document.body.innerText)||'';
    // Victory modal / champion screen
    BOSSES.forEach(function(b){
      if(text.indexOf('You have defeated '+b.name)>=0) defeated[b.id]=true;
    });
    if(text.indexOf('CHAMPION OF ALGEBRAWL')>=0){BOSSES.forEach(function(b){defeated[b.id]=true;});}
    // Enemy HP at zero while fighting a named boss
    var fighting=text.match(/Fighting:\s*([A-Za-z ]+)/);
    var fb=fighting?bossFromText(fighting[1]):null;
    if(fb) currentBoss=fb;
    var hp=text.match(/Enemy HP:\s*(\d+)\/100/);
    if(fb&&hp&&Number(hp[1])<=0){defeated[fb]=true;stamp(fb);}
    // Game save, only if written after this session started (avoids crediting old defeats)
    try{
      var save=JSON.parse(lsGet(saveKey)||'null');
      if(save&&save.timestamp>=started&&Array.isArray(save.enemies)){
        save.enemies.forEach(function(e){ if(e&&e.defeated&&defeated.hasOwnProperty(e.id)){defeated[e.id]=true;stamp(e.id);} });
      }
    }catch(e){}
    if(!currentBoss){
      var bp=(params.get('boss')||'').toLowerCase();
      if(defeated.hasOwnProperty(bp)) currentBoss=bp;
      else if(params.has('topic')) currentBoss='gauss';
    }
    if(!byTopic[topic]) byTopic[topic]={gauss:false,newton:false,fibonacci:false};
    BOSSES.forEach(function(b){ if(defeated[b.id]) byTopic[topic][b.id]=true; });
    lsSet(defKey,JSON.stringify(defeated));
    lsSet(byTopicKey,JSON.stringify(byTopic));
    lsSet(atKey,JSON.stringify(defeatedAt));
  }
  function payload(){
    return {name:name,currentBoss:currentBoss,
      bossesDefeated:{gauss:!!defeated.gauss,newton:!!defeated.newton,fibonacci:!!defeated.fibonacci},
      bossesByTopic:byTopic,
      defeatedAt:defeatedAt,
      defeatedCount:BOSSES.filter(function(b){return defeated[b.id]}).length,
      topic:params.get('topic')||null,updatedAt:Date.now()};
  }
  function send(force){
    if(!name||sending) return;
    detect();
    var p=payload();
    var sig=JSON.stringify([p.name,p.currentBoss,p.bossesDefeated,p.bossesByTopic,p.defeatedAt,p.topic]);
    if(!force&&sig===lastSent) return;
    sending=true;
    var url=DB+'/algebrawl-sessions/'+encodeURIComponent(session)+'/'+encodeURIComponent(studentId)+'.json';
    // Read-merge-write: fold in any ticks already on the board (e.g. earned on
    // another topic in this session) before writing, so this write can only
    // add ticks, never remove them.
    fetch(url,{cache:'no-store'})
      .then(function(r){ return r.ok?r.json():null; })
      .catch(function(){ return null; })
      .then(function(remote){
        if(remote){ mergePeaks(remote.bossesDefeated); mergeByTopic(remote.bossesByTopic); mergeAt(remote.defeatedAt); detect(); }
        var p2=payload();
        var sig2=JSON.stringify([p2.name,p2.currentBoss,p2.bossesDefeated,p2.bossesByTopic,p2.defeatedAt,p2.topic]);
        return fetch(url,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(p2)})
          .then(function(r){ if(r.ok) lastSent=sig2; });
      })
      .catch(function(){})
      .finally(function(){sending=false;});
  }
  function badge(){
    var el=document.getElementById('algebrawl-session-badge');
    if(!el){el=document.createElement('div');el.id='algebrawl-session-badge';
      el.style.cssText='position:fixed;left:8px;bottom:8px;z-index:9999;background:rgba(0,0,0,.75);color:#F2D2BD;'+
        'font:600 13px system-ui,sans-serif;padding:6px 10px;border-radius:8px;border:1px solid #F2D2BD;pointer-events:none';
      document.body.appendChild(el);}
    var ticks=BOSSES.map(function(b){return (defeated[b.id]?'✓ ':'○ ')+b.short;}).join('  ');
    el.textContent=name+' · '+session+' · '+ticks;
  }
  function askName(){
    var wrap=document.createElement('div');
    wrap.style.cssText='position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;padding:16px';
    wrap.innerHTML='<div style="background:#1b141f;border:2px solid #F2D2BD;border-radius:12px;padding:24px;max-width:420px;width:100%;text-align:center;color:#fff;font-family:system-ui,sans-serif">'
      +'<h2 style="color:#F2D2BD;margin:0 0 8px">Algebrawl — class session '+session.replace(/[<>&"]/g,'')+'</h2>'
      +'<p style="margin:0 0 16px">Type your name so your teacher can see which bosses you defeat.</p>'
      +'<input id="algebrawl-session-name" maxlength="40" autocomplete="off" placeholder="Your name" '
      +'style="width:100%;box-sizing:border-box;padding:12px;font-size:18px;text-align:center;border-radius:8px;border:2px solid #562B00">'
      +'<button id="algebrawl-session-go" style="margin-top:14px;padding:12px 28px;font-size:18px;font-weight:700;border-radius:8px;border:0;background:#F2D2BD;color:#1b141f;cursor:pointer">Join session</button></div>';
    document.body.appendChild(wrap);
    var input=wrap.querySelector('#algebrawl-session-name');
    function go(){
      var v=(input.value||'').trim().slice(0,40);
      if(!v){input.focus();return;}
      name=v;lsSet(nameKey,name);wrap.remove();badge();send(true);
    }
    wrap.querySelector('#algebrawl-session-go').addEventListener('click',go);
    input.addEventListener('keydown',function(e){if(e.key==='Enter')go();});
    setTimeout(function(){input.focus();},50);
  }
  function start(){
    if(name){badge();send(true);}else{askName();}
    setInterval(function(){detect();if(name){badge();send(false);}},1000);
    setInterval(function(){send(true);},30000); // heartbeat for last-active
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
