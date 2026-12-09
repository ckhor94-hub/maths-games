/* Playgrounds live session tracking (prototype only) — v2.
   Active only when ?session=<code> is in the student link. No session = nothing sent.
   Writes to Calvin's existing Firebase Realtime Database (maths-quiz-game project)
   under game-sessions/playgrounds/<code>/<studentId> via REST. No SDK, no apiKey needed.

   v2 fixes (9 Dec 2026 audit):
   - Totals ACCUMULATE across topics: each topic+difficulty the student opens in
     this session keeps its own baseline (progress from before the session is not
     credited) and its own session XP/missions/badges, persisted in localStorage.
     Switching topic (e.g. Percentages -> Fractions) or reloading never wipes the
     other topic; the board row shows the combined total plus a per-topic
     breakdown (payload.topics). Legacy v1 baselines
     (playgrounds_session_base_<session>_<slug>_<diff>) are picked up, so work
     done under v1 in another topic is recovered even before revisiting it.
   - The footer pill and the board update immediately on an answer: localStorage
     writes to the progress save are hooked, the header XP text is observed
     (the engine debounces its save by 200ms, so a follow-up refresh is queued),
     and the safety poll runs every 250ms instead of 1s.
   - The pill sits bottom-RIGHT (clear of the mission dots, bottom-left),
     wraps within the viewport, and reserves space at the page foot. */
(function(){
  var params=new URLSearchParams(location.search);
  var session=(params.get('session')||'').trim();
  if(!/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(session)) return;
  var DB='https://maths-quiz-game-2fc9f-default-rtdb.asia-southeast1.firebasedatabase.app';
  var slug=(params.get('topic')||'percentages').toLowerCase().replace(/[^a-z0-9-]/g,'')||'percentages';
  var diff=['auto','easy','medium','hard'].indexOf(params.get('difficulty'))>=0?params.get('difficulty'):'auto';
  function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  var nameKey='playgrounds_session_name_'+session, idKey='playgrounds_session_id_'+session,
      storeKey='playgrounds_session_topics_'+session,
      legacyPrefix='playgrounds_session_base_'+session+'_';
  var studentId=lsGet(idKey);
  if(!studentId){studentId='s'+Math.random().toString(36).slice(2,10)+Date.now().toString(36);lsSet(idKey,studentId);}
  function num(v){return (typeof v==='number'&&isFinite(v)&&v>0)?v:0;}
  function clean(o){o=(o&&typeof o==='object')?o:{};return {xp:num(o.xp),missions:num(o.missions),badges:num(o.badges)};}
  function readSaveFor(s,d){
    try{var s2=JSON.parse(lsGet('playgrounds-proto-'+s+'-'+d+'-v1')||'null');
      if(s2&&typeof s2==='object') return {
        xp:num(s2.xp),
        missions:(s2.done&&typeof s2.done==='object')?Object.keys(s2.done).filter(function(k){return s2.done[k]===true;}).length:0,
        badges:(s2.badges&&typeof s2.badges==='object')?Object.keys(s2.badges).filter(function(k){return s2.badges[k]===true;}).length:0};
    }catch(e){}
    return {xp:0,missions:0,badges:0};
  }
  var store={entries:{}};
  try{var parsed=JSON.parse(lsGet(storeKey)||'null');
    if(parsed&&parsed.entries&&typeof parsed.entries==='object') store=parsed;}catch(e){}
  function entryKey(s,d){return s+'|'+d;}
  function ensureEntry(s,d){
    var k=entryKey(s,d), e=store.entries[k];
    if(!e||typeof e!=='object'||!e.base){
      var base=null;
      try{base=JSON.parse(lsGet(legacyPrefix+s+'_'+d)||'null');}catch(err){}
      e={slug:s,difficulty:d,
         base:(base&&typeof base.xp==='number')?clean(base):readSaveFor(s,d),
         cur:{xp:0,missions:0,badges:0},totalXp:0};
      store.entries[k]=e;
      lsSet(legacyPrefix+s+'_'+d,JSON.stringify(e.base));
    }
    e.base=clean(e.base); e.cur=clean(e.cur);
    return e;
  }
  function scanLegacy(){
    try{
      for(var i=0;i<localStorage.length;i++){
        var k=localStorage.key(i);
        if(!k||k.indexOf(legacyPrefix)!==0) continue;
        var rest=k.slice(legacyPrefix.length), cut=rest.lastIndexOf('_');
        if(cut<1) continue;
        var s=rest.slice(0,cut), d=rest.slice(cut+1);
        if(/^[a-z0-9-]+$/.test(s)&&['auto','easy','medium','hard'].indexOf(d)>=0) ensureEntry(s,d);
      }
    }catch(e){}
  }
  var name=lsGet(nameKey)||'', lastSent='', sending=false,
      cur={xp:0,missions:0,badges:0,totalXp:0,topics:{}};
  function detect(){
    scanLegacy();
    ensureEntry(slug,diff);
    var topics={}, total={xp:0,missions:0,badges:0,totalXp:0};
    Object.keys(store.entries).forEach(function(k){
      var e=store.entries[k];
      if(!e||!/^[a-z0-9-]+$/.test(e.slug||'')) return;
      var save=readSaveFor(e.slug,e.difficulty||'auto');
      e.cur={xp:Math.max(e.cur.xp,save.xp-e.base.xp,0),
             missions:Math.max(e.cur.missions,save.missions-e.base.missions,0),
             badges:Math.max(e.cur.badges,save.badges-e.base.badges,0)};
      e.totalXp=save.xp;
      total.xp+=e.cur.xp; total.missions+=e.cur.missions;
      total.badges+=e.cur.badges; total.totalXp+=save.xp;
      var t=topics[e.slug]||(topics[e.slug]={xp:0,missions:0,badges:0});
      t.xp+=e.cur.xp; t.missions+=e.cur.missions; t.badges+=e.cur.badges;
    });
    lsSet(storeKey,JSON.stringify(store));
    cur={xp:total.xp,missions:total.missions,badges:total.badges,
         totalXp:total.totalXp,topics:topics};
  }
  function payload(){
    return {name:name,game:'playgrounds',xp:cur.xp,missionsDone:cur.missions,
      badges:cur.badges,totalXp:cur.totalXp,topic:slug,difficulty:diff,
      topics:cur.topics,updatedAt:Date.now()};
  }
  function send(force){
    if(!name||sending) return;
    detect();
    var p=payload();
    var sig=JSON.stringify([p.name,p.xp,p.missionsDone,p.badges,p.topic,p.topics]);
    if(!force&&sig===lastSent) return;
    sending=true;
    fetch(DB+'/game-sessions/playgrounds/'+encodeURIComponent(session)+'/'+encodeURIComponent(studentId)+'.json',
      {method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(p),keepalive:true})
      .then(function(r){ if(r.ok) lastSent=sig; })
      .catch(function(){})
      .finally(function(){sending=false;});
  }
  function badge(){
    var el=document.getElementById('playgrounds-session-badge');
    if(!el){el=document.createElement('div');el.id='playgrounds-session-badge';
      el.style.cssText='position:fixed;right:8px;left:auto;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:9999;'+
        'background:rgba(0,0,0,.78);color:#ffffff;font:600 13px system-ui,sans-serif;padding:6px 10px;'+
        'border-radius:8px;pointer-events:none;max-width:min(92vw,440px);text-align:right;overflow-wrap:anywhere;line-height:1.35';
      document.body.appendChild(el);
      if(!document.body.style.paddingBottom) document.body.style.paddingBottom='56px';}
    var parts=Object.keys(cur.topics).filter(function(s){
        var t=cur.topics[s]; return s===slug||t.xp>0||t.missions>0;})
      .sort().map(function(s){var t=cur.topics[s];
        return s+' '+t.xp+' XP/'+t.missions+(t.missions===1?' mission':' missions');});
    el.textContent=name+' · '+session+' · '+cur.xp+' XP · '+cur.missions+
      (cur.missions===1?' mission':' missions')+
      (parts.length>1?' ('+parts.join(' · ')+')':'');
  }
  var refreshQueued=false;
  function refresh(){
    if(refreshQueued) return; refreshQueued=true;
    setTimeout(function(){refreshQueued=false;detect();if(name){badge();send(false);}},0);
  }
  try{
    var origSet=Storage.prototype.setItem;
    Storage.prototype.setItem=function(k,v){
      origSet.apply(this,arguments);
      if(typeof k==='string'&&k.indexOf('playgrounds-proto-')===0) refresh();
    };
  }catch(e){}
  function watchHeader(){
    var xpEl=document.getElementById('xpText');
    if(xpEl&&window.MutationObserver){
      new MutationObserver(function(){refresh();setTimeout(refresh,260);})
        .observe(xpEl,{childList:true,characterData:true,subtree:true});
    }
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
    detect(); watchHeader();
    if(name){badge();send(true);}else{askName();}
    setInterval(function(){detect();if(name){badge();send(false);}},250);
    setInterval(function(){send(true);},30000);
    window.addEventListener('pagehide',function(){send(true);});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
