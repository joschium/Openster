// Als Web-App liegt der obere Rand unter Statusleiste und Weichzeichner: „Zurück“ deutlich tiefer setzen
if(navigator.standalone||matchMedia('(display-mode: standalone)').matches){
  document.documentElement.classList.add('webapp');
  const style=document.createElement('style');
  style.textContent='.webapp a.back,.webapp a.zurueck{margin-top:calc(72px + env(safe-area-inset-top))!important}';
  document.head.append(style);
}

// Als Web-App zeigt iOS oft noch lange den alten Stand aus dem Zwischenspeicher.
// Beim Öffnen kurz nachfragen, ob es eine neuere Fassung gibt, und sie dann gleich laden.
(async()=>{
  // nicht mitten in der Spotify-Anmeldung oder mit Angaben in der Adresse
  if(location.search)return;
  const url=location.href.split('#')[0];
  const key='stand '+location.pathname;
  try{
    const head=await fetch(url,{method:'HEAD',cache:'no-store'});
    const server=Date.parse(head.headers.get('last-modified')),here=Date.parse(document.lastModified);
    // je Stand nur ein Versuch, damit nichts endlos neu lädt
    if(!head.ok||!(server>here+2000)||sessionStorage[key]==server)return;
    sessionStorage[key]=server;
    const parts=[...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(e=>e.src||e.href).filter(x=>x.startsWith(location.origin));
    await Promise.all([url,...parts].map(x=>fetch(x,{cache:'reload'}).then(r=>r.blob())));
    location.reload();
  }catch(e){}
})();

// Listen, die in sich scrollen, zeigen das: sie laufen am Rand weich aus, unten steht ein kleiner Pfeil
for(const list of document.querySelectorAll('#lists,#sets,#list')){
  const hint=document.createElement('div');hint.className='scrollhint';hint.setAttribute('aria-hidden','true');list.after(hint);
  const check=()=>{
    const below=list.clientHeight>0&&list.scrollTop+list.clientHeight<list.scrollHeight-3;
    list.classList.toggle('mehr-unten',below);hint.classList.toggle('an',below);
    list.classList.toggle('mehr-oben',list.clientHeight>0&&list.scrollTop>3);
  };
  list.addEventListener('scroll',check,{passive:true});
  new ResizeObserver(check).observe(list);
  new MutationObserver(check).observe(list,{childList:true,subtree:true});
}
