// Rückfragen im Aussehen der App statt der Meldungen des Systems: await ask(Frage,Erklärung,Ja-Knopf) → true/false
(()=>{
  const style=document.createElement('style');
  style.textContent=`#ask{box-sizing:border-box;width:min(360px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;padding:24px 22px 18px;border:0;border-radius:26px;background:var(--d-box,#fbf8f2);color:var(--d-fg,#1f1d1b);font:15px/1.45 system-ui,sans-serif;text-align:center;box-shadow:0 24px 70px rgba(31,29,27,.35)}
#ask[open]{animation:askIn .22s cubic-bezier(.2,.8,.3,1)}
#ask::backdrop{background:rgba(31,29,27,.45)}
#ask h2{margin:0 0 6px;font-size:20px;line-height:1.3;color:inherit}
#ask p{margin:0 0 18px;color:var(--d-mut,#6d675e)}
#ask button{display:block;box-sizing:border-box;width:100%;min-height:48px;margin:8px 0 0;padding:10px 16px;border:0;border-radius:99px;font:600 16px system-ui,sans-serif;cursor:pointer;box-shadow:none}
#ask .yes{background:var(--d-fg,#1f1d1b);color:var(--d-ink,#fff)}
#ask .no{background:transparent;color:inherit}
/* das gedrehte Spiel nimmt die Rückfrage mit */
html.upside #ask{rotate:180deg}
html.quer #ask{rotate:var(--turn)}
@keyframes askIn{from{opacity:0;translate:0 14px}}`;
  document.head.append(style);
  window.ask=(title,text,yes,no='Abbrechen')=>new Promise(done=>{
    const box=document.createElement('dialog');box.id='ask';
    const el=(tag,props)=>box.appendChild(Object.assign(document.createElement(tag),props));
    const end=answer=>{box.close();box.remove();done(answer)};
    el('h2',{textContent:title});el('p',{textContent:text});
    el('button',{type:'button',className:'yes',textContent:yes,onclick:()=>end(true)});
    // der ungefährliche Weg ist vorausgewählt
    el('button',{type:'button',className:'no',textContent:no,autofocus:true,onclick:()=>end(false)});
    box.oncancel=e=>{e.preventDefault();end(false)};
    box.onclick=e=>{if(e.target==box){const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)end(false)}};
    document.body.append(box);box.showModal();
  });
})();
