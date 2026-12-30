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
  const icon=(paths,cls)=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.setAttribute('class',cls||'');s.innerHTML=paths;return s};
  const line='fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
  const DEVICES=`<g ${line}><rect x="2.5" y="4" width="12.5" height="16" rx="2.2"/><rect x="14" y="9" width="7.5" height="12" rx="1.8" fill="var(--sheet,none)"/><path d="M7.5 17h2.5M17 18.2h1.5"/></g>`;
  const el=(tag,attrs,...kids)=>{const e=document.createElement(tag);Object.assign(e,attrs);e.append(...kids.filter(k=>k!=null&&k!==false));return e};

  const style=el('style',{textContent:`
#pairLink{position:fixed;right:52px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:10;width:36px;height:36px;margin:0;padding:7px;border:0;border-radius:50%;background:transparent;color:inherit;opacity:.45}
#pairLink svg{display:block;width:100%;height:100%}
#pair{--sheet:#fbf8f2;--ink:#1f1d1b;--soft:#6d675e;--edge:#e4dccd;--tile:#fff;--gold:#d9a54c;box-sizing:border-box;width:min(380px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 32px);overflow:auto;padding:26px 22px 22px;border:0;border-radius:26px;background:var(--sheet);color:var(--ink);font-size:15px;line-height:1.45;text-align:center;box-shadow:0 24px 70px rgba(31,29,27,.35)}
#pair[open]{animation:pairIn .28s cubic-bezier(.2,.8,.3,1)}
#pair::backdrop{background:rgba(31,29,27,.45)}
@keyframes pairIn{from{opacity:0;translate:0 18px}}
@media(max-width:600px){#pair{margin-bottom:calc(12px + env(safe-area-inset-bottom))}}
#pair .round{position:absolute;top:12px;width:32px;height:32px;margin:0;padding:0;border:0;border-radius:50%;background:transparent;color:var(--soft);font-family:inherit;font-size:26px;font-weight:400;line-height:30px;text-align:center}
#pair .x{right:12px}#pair .back{left:12px}
#pair .badge{display:flex;align-items:center;justify-content:center;width:72px;height:72px;margin:0 auto 12px;border-radius:50%;background:var(--ink);color:var(--gold);--sheet:var(--ink)}
#pair .badge svg{width:40px;height:40px}
#pair .badge.ok{background:var(--gold);color:#1f1d1b;--sheet:var(--gold)}
#pair h2{margin:0 0 4px;font-size:21px;line-height:1.25}
#pair p{margin:0 0 18px;color:var(--soft);text-wrap:balance}
#pair button.big,#pair button.second{box-sizing:border-box;display:block;width:100%;margin:8px 0 0;padding:14px;border-radius:14px;font-family:inherit;font-size:16px;font-weight:600;line-height:1.3}
#pair button.big{border:0;background:var(--ink);color:var(--sheet)}
#pair button.second{border:1px solid var(--edge);background:var(--tile);color:var(--ink)}
#pair button.quiet{display:inline-block;width:auto;margin:16px 0 0;padding:4px 8px;border:0;background:transparent;color:var(--soft);font-family:inherit;font-size:13px;font-weight:400;line-height:1.4;text-decoration:underline}
#pair button small{display:block;margin-top:2px;font-size:12.5px;font-weight:400;opacity:.7}
#pair .qr{display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:232px;height:232px;margin:0 auto 14px;border-radius:18px;background:#fff}
#pair .code{margin:0 0 6px;font:600 15px/1.6 ui-monospace,Menlo,monospace;letter-spacing:.5px;word-spacing:4px;user-select:all}
#pair input{box-sizing:border-box;width:100%;margin:0;padding:14px;border:1.5px solid var(--edge);border-radius:14px;background:var(--tile);color:var(--ink);font-size:16px;font-family:ui-monospace,Menlo,monospace;text-align:center}
#pair input:focus{outline:none;border-color:var(--gold)}
#pair .error{margin:0 0 14px;padding:12px;border-radius:14px;background:rgba(180,71,60,.12);color:var(--ink);font-size:14px}
#pair pre{margin:8px 0;padding:10px;border-radius:10px;background:#1f1d1b;color:#f4efe6;font-size:11.5px;text-align:left;white-space:pre-wrap}`});
  const link=el('button',{id:'pairLink',type:'button'},icon(DEVICES)),box=el('dialog',{id:'pair'});
  link.setAttribute('aria-label','Geräte koppeln');link.title='Geräte koppeln';
  document.head.append(style);document.body.append(link,box);

  let view='start',shown='',note='';
  const go=next=>{view=next;note='';draw(true)};
  const button=(cls,text,click,sub)=>el('button',{type:'button',className:cls,onclick:click},text,sub&&el('small',{textContent:sub}));
  const badge=ok=>el('div',{className:ok?'badge ok':'badge'},ok?icon(`<path ${line} stroke-width="2.6" d="m5 12.5 4.5 4.5L19 7.5"/>`):icon(DEVICES));
  const title=text=>el('h2',{textContent:text}),text=t=>el('p',{textContent:t});
  const copy=(value,done='Kopiert ✓')=>e=>navigator.clipboard.writeText(value).then(()=>e.target.textContent=done).catch(()=>{});
  const ago=at=>{const min=Math.round((Date.now()-at)/60000);return !at?'Wird abgeglichen …':min<1?'Gerade eben abgeglichen':min<60?`Vor ${min} Min. abgeglichen`:`Zuletzt abgeglichen um ${new Date(at).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'})} Uhr`};

  function trouble(problem){
    const rules=problem.status==401;
    return [el('div',{className:'error'},rules?'Die Datenbank erlaubt das Abgleichen noch nicht. In Firebase fehlt die Regel für „sync“.':'Gerade keine Verbindung zur Datenbank.',
      rules&&el('pre',{textContent:RULE})),
      rules&&button('second','Regel kopieren',copy(RULE)),button('big','Noch einmal versuchen',()=>Sync.run())];
  }
  async function join(value){
    if(!Sync.clean(value)){note='Das sieht nicht nach einem Kopplungs-Code aus.';return draw(true)}
    view='start';note='';await Sync.pair(value);draw(true);
  }
  const views={
    start(){
      const code=Sync.paired(),problem=Sync.problem();
      if(!code)return [badge(),title('Geräte koppeln'),text('Deine Karten, Jahre und Namen auf iPad und iPhone gleich.'),
        button('big','Erstes Gerät',async()=>{view='show';await Sync.create();draw(true)},'Code anzeigen'),
        button('second','Weiteres Gerät',()=>go('enter'),'Code scannen oder eingeben')];
      if(problem)return [badge(),title('Geräte koppeln'),...trouble(problem),button('quiet','Kopplung aufheben',()=>go('leave'))];
      return [badge(true),title('Gekoppelt'),text(ago(+localStorage.syncat)),
        button('second','Weiteres Gerät hinzufügen',()=>go('show')),button('quiet','Kopplung aufheben',()=>go('leave'))];
    },
    show(){
      const code=Sync.paired(),problem=Sync.problem();
      if(problem)return [title('Code anzeigen'),...trouble(problem)];
      if(!code)return [title('Code anzeigen'),text('Einen Moment …')];
      const qr=el('div',{className:'qr'});
      (window.QRCode?Promise.resolve():Sync.script('https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'))
        .then(()=>new QRCode(qr,{text:location.origin+location.pathname+'#koppeln='+code,width:200,height:200,correctLevel:QRCode.CorrectLevel.M}))
        .catch(()=>qr.remove());
      return [title('Auf dem anderen Gerät'),text('Openster öffnen, unten auf das Geräte-Symbol und „Weiteres Gerät“ tippen.'),qr,
        el('div',{className:'code',textContent:code.match(/.{4}/g).join(' ')}),
        button('second','Code kopieren',copy(code)),button('big','Fertig',()=>go('start'))];
    },
    enter(){
      const input=el('input',{placeholder:'Code',autocapitalize:'off',autocomplete:'off',spellcheck:false,onkeydown:e=>{if(e.key=='Enter')join(input.value)},oninput:()=>{if(Sync.clean(input.value))join(input.value)}});
      input.setAttribute('aria-label','Code vom anderen Gerät');
      // die Kamera gibt es nur, wenn die Scheibe da ist (mit Spotify verbunden)
      const disc=document.getElementById('disc'),camera=disc?.offsetParent&&button('big','QR-Code scannen',()=>{box.close();disc.click()});
      return [title('Code übernehmen'),text(note||'Zeig auf dem ersten Gerät den Code an.'),camera,
        button(camera?'second':'big','Kopierten Code einfügen',()=>navigator.clipboard.readText().then(join).catch(()=>input.focus())),
        el('p',{textContent:'oder eintippen',style:'margin:14px 0 8px;font-size:13px'}),input];
    },
    leave(){
      return [title('Kopplung aufheben?'),text('Alles bleibt auf diesem Gerät, es wird nur nicht mehr abgeglichen.'),
        button('big','Aufheben',()=>{Sync.unpair();go('start')}),button('second','Abbrechen',()=>go('start'))];
    }
  };
  function draw(force){
    if(!box.open)return;
    const state=JSON.stringify([view,Sync.paired(),Sync.problem()?.message,view=='start'&&ago(+localStorage.syncat)]);
    // nicht neu aufbauen, während jemand tippt
    if(!force&&(state==shown||view=='enter'))return;
    shown=state;
    const close=button('round x','×',()=>box.close());close.setAttribute('aria-label','Schließen');
    const back=view!='start'&&button('round back','‹',()=>go('start'));if(back)back.setAttribute('aria-label','Zurück');
    box.replaceChildren(...[back,close,...views[view]()].filter(Boolean));
  }
  const open=()=>{view='start';note='';if(!box.open)box.showModal();draw(true);box.querySelector('.x').blur()};
  link.onclick=()=>{open();Sync.run()};
  box.onclick=e=>{if(e.target!=box)return;const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()};
  Sync.watch(()=>draw());
  Sync.open=open;
  // Code aus der Kamera-App oder einem Link
  const hash=Sync.clean(location.hash.includes('koppeln=')?location.hash:'');
  if(hash){history.replaceState(null,'',location.pathname+location.search);Sync.pair(hash).then(open)}
})();
