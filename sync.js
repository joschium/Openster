// Eigene Geräte koppeln: gespeicherte Karten, bestätigte Jahre, benutzte Songs und Spielernamen werden über die
// Firebase-Datenbank abgeglichen. Wer den langen Kopplungs-Code kennt, gehört dazu. Die Spotify-Anmeldung und der
// Discogs-Schlüssel bleiben immer auf dem Gerät.
const Sync=(()=>{
  const MAPS=['mixyears','okyears','films'];
  const read=(k,otherwise)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??otherwise}catch(e){return otherwise}};
  const paired=()=>localStorage.getItem('sync');

  // alles, was abgeglichen wird, als flache Liste „Bereich/Schlüssel“: so lässt sich Eintrag für Eintrag vergleichen
  function local(){
    const s={};
    for(const x of read('sets',[]))s['sets/'+x.key]=x;
    for(const m of MAPS)for(const [k,v] of Object.entries(read(m,{})))s[m+'/'+k]=v;
    for(const k of read('used',[]))s['used/'+k]=1;
    const players=read('players',[]);
    if(players.some(Boolean))s.players={players,seating:read('seating',[]),numbers:read('numbers',[])};
    return s;
  }
  // Was sich hier seit dem letzten Abgleich geändert hat (auch Gelöschtes), gilt; sonst der Stand der Datenbank.
  // Beim ersten Mal ist noch nichts gemeinsam: dann kommt beides zusammen
  function merge(base,mine,theirs){
    const out={};
    for(const k of new Set([...Object.keys(theirs),...Object.keys(mine),...Object.keys(base)])){
      let v=JSON.stringify(mine[k])!==JSON.stringify(base[k])?mine[k]:theirs[k];
      // Spielernamen: ein neu gekoppeltes Gerät übernimmt die vorhandenen
      if(k=='players'&&!base[k]&&theirs[k])v=theirs[k];
      if(v!==undefined)out[k]=v;
    }
    return out;
  }
  const same=(a,b)=>Object.keys(a).length==Object.keys(b).length&&Object.keys(a).every(k=>JSON.stringify(a[k])===JSON.stringify(b[k]));
  const set=(k,v)=>{const text=JSON.stringify(v);if(localStorage.getItem(k)!==text)localStorage.setItem(k,text)};
  function store(all,before){
    const part=name=>Object.entries(all).filter(([k])=>k.startsWith(name+'/')).map(([k,v])=>[k.slice(name.length+1),v]);
    const changed=name=>{const keys=new Set(Object.keys({...all,...before}).filter(k=>k==name||k.startsWith(name+'/')));return [...keys].some(k=>JSON.stringify(all[k])!==JSON.stringify(before[k]))};
    if(changed('sets')){
      // bisherige Reihenfolge behalten, Neues von anderen Geräten nach vorn
      const next=new Map(part('sets')),old=read('sets',[]).map(x=>String(x.key));
      set('sets',[...[...next].filter(([k])=>!old.includes(k)).map(x=>x[1]),...old.filter(k=>next.has(k)).map(k=>next.get(k))]);
    }
    for(const m of MAPS)if(changed(m))set(m,Object.fromEntries(part(m)));
    if(changed('used'))set('used',part('used').map(x=>x[0]));
    if(changed('players')&&all.players)for(const k of ['players','seating','numbers'])set(k,all.players[k]);
    return changed('sets')||changed('players');
  }

  const script=src=>new Promise((done,fail)=>{const s=document.createElement('script');s.src=src;s.onload=done;s.onerror=()=>{s.remove();fail(Error('Keine Verbindung.'))};document.head.append(s)});
  let loading;
  const ready=()=>loading||=(async()=>{
    if(typeof FIREBASE=='undefined')await script('netz-config.js');
    if(typeof Netz=='undefined')await script('netz.js');
  })().catch(e=>{loading=null;throw e});

  let running,problem=null,touched=false;
  addEventListener('pointerdown',()=>touched=true,{once:true,capture:true});
  const told=[],tell=()=>told.forEach(f=>f());
  function run(){
    return running||=(async()=>{
      const code=paired();if(!code)return;
      try{
        await ready();
        const raw=await Netz.get(`sync/${code}/data`),theirs=raw?JSON.parse(raw):null;
        if(paired()!==code)return;
        const mine=local(),all=merge(theirs?read('syncbase',{}):{},mine,theirs||{});
        const reload=store(all,mine);
        if(!theirs||!same(all,theirs))await Netz.put(`sync/${code}/data`,JSON.stringify(all));
        set('syncbase',all);localStorage.setItem('syncat',Date.now());problem=null;
        // eine gerade geöffnete, noch unberührte Seite zeigt die neuen Sachen sofort
        if(reload&&!touched&&!document.body.classList.contains('playing')&&!document.body.classList.contains('p-index'))location.reload();
      }catch(e){problem=e}
      tell();
    })().finally(()=>running=null);
  }
  const newCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),n=>'abcdefghijkmnpqrstuvwxyz23456789'[n%32]).join('');
  const clean=text=>{const m=String(text).match(/koppeln=([a-z0-9]{24})/i);const c=(m?m[1]:String(text).replace(/[\s-]/g,'')).toLowerCase();return /^[a-z0-9]{24}$/.test(c)?c:null};
  async function pair(text){
    const code=clean(text);if(!code)return false;
    localStorage.setItem('sync',code);localStorage.removeItem('syncbase');localStorage.removeItem('syncat');
    await running;await run();return true;
  }
  function unpair(){for(const k of ['sync','syncbase','syncat'])localStorage.removeItem(k);problem=null;tell()}

  // Änderungen gehen nach wenigen Sekunden hinaus, Neues von anderen kommt beim Öffnen und jede Minute
  setInterval(()=>{
    if(!paired()||document.hidden)return;
    if(!same(local(),read('syncbase',{}))||Date.now()-(+localStorage.getItem('syncat')||0)>60000)run();
  },5000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)run()});
  run();

  return {pair,unpair,run,paired,clean,create:()=>pair(newCode()),problem:()=>problem,watch:f=>told.push(f),script,ready};
})();

// ---------- Bedienung: nur auf der Startseite ----------
if(document.body.classList.contains('p-index'))(()=>{
  const RULE=`"sync": {
  "$code": {
    ".read": "auth != null && $code.length >= 20",
    ".write": "auth != null && $code.length >= 20"
  }
}`;
  const el=(tag,text,attrs)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;Object.assign(e,attrs);return e};
  const style=el('style',`
#pairLink{position:fixed;right:14px;top:calc(100px + env(safe-area-inset-top));z-index:2;width:auto;margin:0;padding:8px 14px;border:1px solid rgba(140,122,92,.4);border-radius:99px;background:transparent;color:inherit;font:600 13px/1.4 inherit;font-family:inherit;opacity:.8}
#pair{box-sizing:border-box;width:min(420px,calc(100vw - 28px));max-height:calc(100dvh - 40px);overflow:auto;padding:20px;border:1px solid rgba(140,122,92,.4);border-radius:20px;background:#f4efe6;color:#1f1d1b;font-size:15px;line-height:1.45;text-align:center}
#pair::backdrop{background:rgba(20,18,16,.6)}
#pair h2{margin:0 0 8px;font-size:19px}#pair p{margin:8px 0}
#pair button,#pair input{box-sizing:border-box;width:100%;margin:6px 0;padding:12px;border-radius:12px;font:inherit}
#pair button{border:1px solid rgba(140,122,92,.5);background:#fff;color:#1f1d1b;font-weight:600}
#pair button.main{border-color:#d9a54c;background:#d9a54c}
#pair button.plain{border:0;background:transparent;color:#6d675e;text-decoration:underline}
#pair input{border:1px solid #cfc6b6;background:#fff;color:#1f1d1b;text-align:center}
#pair .qr{display:flex;justify-content:center;margin:12px 0;padding:14px;border-radius:14px;background:#fff}
#pair code{display:block;font-size:14px;overflow-wrap:anywhere;user-select:all}
#pair pre{margin:8px 0;padding:10px;border-radius:10px;background:#1f1d1b;color:#f4efe6;font-size:12px;text-align:left;white-space:pre-wrap}
#pair .note{font-size:13px;color:#6d675e}`);
  const link=el('button','Geräte koppeln',{id:'pairLink',type:'button'}),box=el('dialog',null,{id:'pair'});
  document.head.append(style);document.body.append(link,box);
  const label=()=>link.textContent=Sync.paired()?'Geräte gekoppelt ✓':'Geräte koppeln';
  let shown='';
  function draw(force){
    label();
    if(!box.open)return;
    const code=Sync.paired(),problem=Sync.problem(),at=+localStorage.syncat;
    const state=JSON.stringify([code,problem?.message,at]);
    if(!force&&state==shown)return;
    shown=state;
    const parts=[el('h2','Geräte koppeln')];
    const button=(text,cls,click)=>el('button',text,{type:'button',className:cls,onclick:click});
    if(problem){
      if(problem.status==401){
        parts.push(el('p','Die Datenbank erlaubt das noch nicht. Ergänze in Firebase unter „Realtime Database → Regeln“ diesen Block innerhalb von "rules", neben "rooms" (mit Komma dazwischen), und tippe auf „Veröffentlichen“:'),el('pre',RULE),
          button('Regel kopieren','',e=>navigator.clipboard.writeText(RULE).then(()=>e.target.textContent='Kopiert ✓')),button('Noch einmal versuchen','main',()=>Sync.run()));
      }else parts.push(el('p',problem.message),button('Noch einmal versuchen','main',()=>Sync.run()));
    }
    if(!code){
      parts.push(el('p','Gespeicherte Karten, bestätigte Jahre, benutzte Songs und Spielernamen sind dann auf allen deinen Geräten gleich. Die Spotify-Anmeldung bleibt auf jedem Gerät.'),
        button('Dieses Gerät zuerst: Code erzeugen','main',()=>Sync.create().then(()=>draw(true))));
      const input=el('input',null,{placeholder:'Code vom anderen Gerät',autocapitalize:'off',autocomplete:'off',spellcheck:false});
      input.setAttribute('aria-label','Code vom anderen Gerät');
      parts.push(input,button('Mit Code koppeln','',async()=>{if(!await Sync.pair(input.value))input.value='',input.placeholder='Das ist kein gültiger Code';else draw(true)}));
    }else if(!problem){
      const qr=el('div',null,{className:'qr'});
      parts.push(el('p',at?`Abgeglichen um ${new Date(at).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'})} Uhr.`:'Wird abgeglichen …'),
        el('p','Auf dem anderen Gerät Openster öffnen, die Scheibe antippen und diesen Code scannen:'),qr,el('code',code),
        button('Code kopieren','',e=>navigator.clipboard.writeText(code).then(()=>e.target.textContent='Kopiert ✓')),
        el('p','Zwischen Apple-Geräten kannst du den Code auch dort einfügen. Gib ihn niemand anderem.',{className:'note'}));
      (window.QRCode?Promise.resolve():Sync.script('https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'))
        .then(()=>new QRCode(qr,{text:location.origin+location.pathname+'#koppeln='+code,width:200,height:200,correctLevel:QRCode.CorrectLevel.M}))
        .catch(()=>qr.remove());
    }
    if(code)parts.push(button('Kopplung auf diesem Gerät aufheben','plain',()=>{Sync.unpair();draw(true)}));
    parts.push(button('Schließen','',()=>box.close()));
    box.replaceChildren(...parts);
  }
  link.onclick=()=>{box.showModal();draw(true);Sync.run()};
  Sync.watch(()=>draw());
  Sync.open=()=>{if(!box.open)box.showModal();draw(true)};
  label();
  // Code aus der Kamera-App oder einem Link
  const hash=Sync.clean(location.hash.includes('koppeln=')?location.hash:'');
  if(hash){history.replaceState(null,'',location.pathname+location.search);Sync.pair(hash).then(()=>Sync.open())}
})();
