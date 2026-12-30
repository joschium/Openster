// Als Web-App liegt der obere Rand unter Statusleiste und Weichzeichner: stil.css setzt „Zurück“ dann tiefer
if(navigator.standalone||matchMedia('(display-mode: standalone)').matches)document.documentElement.classList.add('webapp');

// Als Web-App zeigt iOS oft noch lange den alten Stand aus dem Zwischenspeicher.
// Beim Öffnen kurz nachfragen, ob es eine neuere Fassung gibt, und sie dann gleich laden.
(async()=>{
  // nicht mitten in der Spotify-Anmeldung
  if(/[?&](code|error)=/.test(location.search))return;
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

// Passt eine Seite ganz auf den Bildschirm, lässt sie sich auch nicht verschieben oder wippen.
// Beim Tippen bleibt sie beweglich, damit die Tastatur das Feld hochschieben kann
{
  const root=document.documentElement;
  const typing=()=>document.activeElement?.matches('input:not([type=checkbox],[type=radio],[type=button]),textarea,[contenteditable]');
  const fit=()=>{
    const fits=!typing()&&root.scrollHeight<=innerHeight+1&&root.scrollWidth<=root.clientWidth+1;
    if(fits&&!root.classList.contains('fits')&&scrollY)scrollTo(0,0);
    root.classList.toggle('fits',fits);
  };
  document.head.append(Object.assign(document.createElement('style'),{textContent:'html.fits,html.fits body{overflow:hidden;overscroll-behavior:none}'}));
  let due;const soon=()=>{if(!due)due=requestAnimationFrame(()=>{due=0;fit()})};
  new ResizeObserver(soon).observe(document.body);
  new MutationObserver(soon).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','open','data-step']});
  for(const what of ['resize','load','focusin','focusout','transitionend','animationend'])addEventListener(what,soon,true);
  soon();
}
