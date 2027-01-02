// Datenaustausch zwischen iPad und Handys über die Firebase Realtime Database, ohne deren Bibliothek
const Netz=(()=>{
  const cfg=()=>typeof FIREBASE=='object'&&FIREBASE;
  const saved=()=>{try{return JSON.parse(localStorage.netz||'null')}catch(e){return null}};
  let signing;
  // jedes Gerät meldet sich namenlos an und behält seine Kennung
  async function signIn(){
    let me=saved();
    if(me&&me.key==cfg().apiKey&&me.until>Date.now()+60000)return me;
    return signing||=(async()=>{
      try{
        if(me?.key==cfg().apiKey){
          const r=await fetch((cfg().tokenURL||'https://securetoken.googleapis.com/v1')+'/token?key='+cfg().apiKey,{method:'POST',body:new URLSearchParams({grant_type:'refresh_token',refresh_token:me.refresh})});
          if(r.ok){const d=await r.json();return keep(d.user_id,d.id_token,d.refresh_token,d.expires_in)}
        }
        const r=await fetch((cfg().authURL||'https://identitytoolkit.googleapis.com/v1')+'/accounts:signUp?key='+cfg().apiKey,{method:'POST',headers:{'Content-Type':'application/json'},body:'{"returnSecureToken":true}'});
        if(!r.ok)throw Error('Anmeldung bei der Datenbank abgelehnt. Ist „Anonym“ aktiviert?');
        const d=await r.json();return keep(d.localId,d.idToken,d.refreshToken,d.expiresIn);
      }finally{signing=null}
    })();
  }
  function keep(uid,token,refresh,seconds){
    const me={key:cfg().apiKey,uid,token,refresh,until:Date.now()+seconds*1000};
    localStorage.netz=JSON.stringify(me);return me;
  }
  const url=(path,me)=>cfg().databaseURL.replace(/\/$/,'')+'/'+path+'.json?auth='+me.token;
  async function call(method,path,value){
    // kurze Nachrichten gehen auch dann noch raus, wenn die Seite gerade geschlossen wird
    const r=await fetch(url(path,await signIn()),{method,keepalive:method=='POST'||method=='PUT'&&document.hidden,body:value===undefined?undefined:JSON.stringify(value)});
    if(!r.ok)throw Object.assign(Error('Datenbank-Fehler '+r.status),{status:r.status});
    return r.json();
  }
  // bleibt an einem Zweig dran; meldet bei jeder Änderung den ganzen Inhalt
  function listen(path,changed,lost){
    let source,tree=null,closed=false,retry,opening=0;
    function set(at,data){
      const keys=at.split('/').filter(Boolean);
      if(!keys.length)return void(tree=data);
      tree??={};let node=tree;
      for(const k of keys.slice(0,-1))node=node[k]??={};
      const last=keys.at(-1);
      if(data===null)delete node[last];else node[last]=data;
    }
    async function open(){
      clearTimeout(retry);source?.close();
      if(closed)return;
      // wird während der Anmeldung noch einmal geöffnet oder geschlossen, gilt nur der letzte Versuch
      const mine=++opening;
      let me;try{me=await signIn()}catch(e){if(mine==opening)again();return}
      if(closed||mine!=opening)return;
      source=new EventSource(url(path,me));
      const apply=patch=>e=>{
        const {path:at,data}=JSON.parse(e.data);
        if(patch)for(const k in data)set(at+'/'+k,data[k]);else set(at,data);
        changed(tree);
      };
      source.addEventListener('put',apply(false));
      source.addEventListener('patch',apply(true));
      source.addEventListener('auth_revoked',open);
      source.addEventListener('cancel',again);
      source.onerror=again;
    }
    function again(){source?.close();lost?.();clearTimeout(retry);retry=setTimeout(open,2000)}
    // nach dem Sperrbildschirm ist die Verbindung oft tot, ohne dass es jemand merkt
    const wake=()=>{if(!document.hidden)open()};
    document.addEventListener('visibilitychange',wake);
    open();
    return {close(){closed=true;clearTimeout(retry);source?.close();document.removeEventListener('visibilitychange',wake)}};
  }
  return {cfg,signIn,listen,
    get:p=>call('GET',p),put:(p,v)=>call('PUT',p,v),post:(p,v)=>call('POST',p,v),del:p=>call('DELETE',p)};
})();
