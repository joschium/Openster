// Schalter für Hell/Dunkel. Ohne eigene Wahl gilt die Einstellung des Geräts.
(()=>{
  const link=document.querySelector('link[href="dunkel.css"]');
  const system=matchMedia('(prefers-color-scheme:dark)');
  const get=()=>{try{return localStorage.theme}catch(e){}};
  const isDark=()=>get()?get()=='dark':system.matches;
  let button;
  function apply(){
    link.media=get()=='dark'?'screen':get()=='light'?'not all':'screen and (prefers-color-scheme:dark)';
    button?.setAttribute('aria-pressed',isDark());
  }
  apply();
  addEventListener('DOMContentLoaded',()=>{
    const style=document.createElement('style');
    style.textContent='#theme{position:fixed;right:10px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:10;width:36px;height:36px;margin:0;padding:8px;border:0;border-radius:50%;background:transparent;color:inherit;opacity:.45;cursor:pointer}#theme svg{display:block;width:20px;height:20px}@media print{#theme{display:none}}';
    button=document.createElement('button');
    button.id='theme';button.type='button';button.setAttribute('aria-label','Dunkelmodus');
    button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 1 0 18z"/></svg>';
    button.onclick=()=>{
      const dark=!isDark();
      try{if(dark==system.matches)delete localStorage.theme;else localStorage.theme=dark?'dark':'light'}catch(e){}
      apply();
    };
    document.head.append(style);document.body.append(button);
    apply();
  });
  // beim Zurückblättern kann die Wahl auf einer anderen Seite geändert worden sein
  addEventListener('pageshow',apply);
  system.addEventListener?.('change',apply);
})();
