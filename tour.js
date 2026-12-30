// Proberunde (spiel.html?tour): das echte Spiel mit ausgedachtem Spielstand, ohne Spotify und ohne
// etwas zu speichern. Sprechblasen zeigen, was als Nächstes zu tun ist.
if(window.TOUR)addEventListener('load',()=>{
  const song=(year,artist,title)=>({year,spotify:year,artist,first:artist,title,sure:true,uri:'spotify:track:tour'+year});
  // statt Spotify und Playlist
  const queue=[song(1996,'Spice Girls','Wannabe'),song(1976,'ABBA','Dancing Queen'),song(1984,'Prince','Purple Rain'),song(1991,'Nirvana','Come as You Are')];
  draw=async()=>queue.shift();
  play=async()=>{};
  pause=()=>{playing=false};
  loadDevices=async()=>{};
  $('autoturn').checked=false;
  G={v:2,players:[
    {name:'Ben',cards:[song(1983,'Nena','99 Luftballons')],tokens:2,side:'b'},
    {name:'Anna',cards:[song(1975,'Queen','Bohemian Rhapsody'),song(1999,'Lou Bega','Mambo No. 5')],tokens:2,side:'b'}],
    bets:[],picking:null,turn:0,phase:'ready',used:[],deck:[],strict:false,song:null,slot:null};
  ahead=null;render();

  const style=document.createElement('style');
  style.textContent=`#tourHole{position:fixed;z-index:60;border-radius:18px;pointer-events:none;box-shadow:0 0 0 3px #d9a54c,0 0 0 200vmax rgba(20,17,13,.55);transition:left .3s,top .3s,width .3s,height .3s}
#tourHole.none{box-shadow:0 0 0 200vmax rgba(20,17,13,.55)}
#tourSay{position:fixed;z-index:62;box-sizing:border-box;width:min(380px,calc(100vw - 24px));padding:18px 20px 14px;border-radius:20px;background:#fffdf8;color:#1f1d1b;box-shadow:0 18px 40px rgba(0,0,0,.35);text-align:left;font:18px/1.45 system-ui,sans-serif}
#tourSay.new{animation:tourIn .3s cubic-bezier(.2,.9,.3,1.25)}
@keyframes tourIn{from{opacity:0;scale:.9}}
#tourSay h3{margin:0 0 4px;font-size:21px}#tourSay p{margin:0}
#tourSay footer{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px}
#tourSay footer button,#tourSay footer a{font:inherit;font-size:16px;font-weight:600;border:0;margin:0;padding:9px 18px;border-radius:99px;background:#1f1d1b;color:#f4efe6;text-decoration:none;box-shadow:none}
#tourSay footer .quit{padding:9px 0;background:none;color:#6d675e;text-decoration:underline}`;
  const hole=document.createElement('div'),say=document.createElement('div');
  hole.id='tourHole';say.id='tourSay';say.setAttribute('role','dialog');say.setAttribute('aria-live','polite');
  document.head.append(style);document.body.append(hole,say);

  const q=s=>[...document.querySelectorAll(s)];
  const me=()=>G.players[0];
  // at: worauf gezeigt wird und was man antippen darf. next: Knopf zum Weiterlesen. done: sonst geht es von selbst weiter
  const STEPS=[
    {title:'Eine Proberunde',text:'Du spielst Ben, gegen Anna. Ohne Ton, und gespeichert wird nichts. Wer zuerst 10 Karten hat, gewinnt.',next:'Los'},
    {at:'#line .card',title:'Deine Zeitleiste',text:'Jede Karte ist ein Song. Links liegen die älteren, rechts die neueren.',next:'Weiter'},
    {at:'#others',title:'Alle im Blick',text:'Hier stehen die Zeitleisten aller, der Kartenstand und die Token.',next:'Weiter'},
    {at:'#playrow #toggle',use:true,title:'Song abspielen',text:'Tipp auf Play. Titel und Interpret bleiben geheim.',done:()=>G.phase=='guess'},
    {at:'#stage .card, #line>*',use:true,title:'Karte legen',text:'Stell dir vor, der Song klingt nach den Neunzigern. Zieh die Karte mit dem Fragezeichen an ihren Platz oder tipp auf ein +.',done:()=>G.slot!=null},
    {at:'#line>*',use:true,title:'Umdrehen',text:'Wenn sie gut liegt, tipp auf die Karte.',done:()=>G.phase=='shown'},
    {at:'#line>*',title:()=>G.right?'Richtig!':'Daneben',text:()=>G.right?'Der Song ist von 1996. Die Karte bleibt in deiner Zeitleiste.':'Der Song ist von 1996 und gehört hinter 1983. Falsch gelegte Karten sind weg.',next:'Weiter'},
    {at:'#others',use:true,title:'Titel und Interpret',text:'Wer beides wusste, bekommt 1 Token. Tipp auf „Ben“, wenn du „Spice Girls, Wannabe“ gewusst hättest.',next:'Weiter'},
    {at:'#after button',use:true,title:'Nächste Person',text:'Gib weiter an Anna.',done:()=>G.turn==1&&G.phase=='ready'},
    {title:'Anna ist dran',text:'Anna hört ihren Song und legt die Karte.',next:'Zuschauen',
      leave:async()=>{await next();setTimeout(()=>place(2),900)},wait:()=>G.slot!=null},
    {at:'#others .row',use:true,title:'Einspruch!',text:'Anna legt ganz nach rechts. Du bist sicher: Der Song klingt nach den Siebzigern. Tipp auf deinen Namen, um mit einem Token zu widersprechen.',done:()=>G.picking==0||G.bets.length>0},
    {at:'#line>*',use:true,title:'Wohin gehört er?',text:'Tipp auf die freie Stelle, die du für richtig hältst.',done:()=>G.bets.length>0},
    {at:'#line>*',use:true,title:'Aufdecken',text:'Jetzt dreht Anna ihre Karte um. Tipp darauf.',done:()=>G.phase=='shown'},
    {at:'#others',title:()=>G.thief==0?'Die Karte gehört dir':'Kein Treffer',
      text:()=>G.thief==0?'Der Song ist von 1976. Anna lag falsch, du richtig: Die Karte wandert in deine Zeitleiste.':'Der Song ist von 1976. Dein Token saß nicht richtig und ist weg.',next:'Weiter'},
    {at:'#after button',use:true,title:'Du bist wieder dran',text:'Tipp auf den Knopf.',done:()=>G.turn==0&&G.phase=='ready'},
    {at:'#playrow>*',title:'Joker-Karte',text:'Zum Zeigen hast du jetzt 5 Token. Dafür gäbe es eine Karte, die ohne Raten an die richtige Stelle kommt.',next:'Weiter',
      enter:()=>{me().tokens=5;render()}},
    {at:'#playrow #toggle',use:true,title:'Noch ein Song',text:'Tipp auf Play.',done:()=>G.phase=='guess'},
    {at:'#playrow>*',title:'Während der Song läuft',text:'Links beginnt er von vorn, in der Mitte pausierst du. Rechts holst du für 1 Token einen anderen Song.',next:'Weiter'},
    {title:'Das war’s',text:'Mehr braucht ihr nicht. Viel Spaß!',end:true}
  ];

  let at=-1,busy=null;
  function go(n){
    at=n;busy=null;const s=STEPS[at];
    s.enter?.();
    const value=x=>typeof x=='function'?x():x;
    say.textContent='';
    const h=document.createElement('h3'),p=document.createElement('p'),foot=document.createElement('footer');
    h.textContent=value(s.title);p.textContent=value(s.text);
    const link=(text,href,cls)=>{const a=document.createElement('a');a.textContent=text;a.href=href;a.className=cls||'';return a};
    if(s.end)foot.append(link('Nochmal','spiel.html?tour','quit'),link('Spiel einrichten','spiel.html'));
    else{
      foot.append(link('Beenden','./','quit'));
      if(s.next){
        const b=document.createElement('button');b.type='button';b.textContent=s.next;
        b.onclick=()=>{if(s.leave){busy=s.wait;s.leave()}else go(at+1)};
        foot.append(b);
      }
    }
    say.append(h,p,foot);
    say.classList.remove('new');void say.offsetWidth;say.classList.add('new');
  }

  // die sichtbaren Ziele als ein Rechteck
  function area(){
    const list=STEPS[at].at?q(STEPS[at].at):[];
    const boxes=list.map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);
    if(!boxes.length)return null;
    const l=Math.min(...boxes.map(r=>r.left))-8,t=Math.min(...boxes.map(r=>r.top))-8;
    return {l,t,w:Math.max(...boxes.map(r=>r.right))+8-l,h:Math.max(...boxes.map(r=>r.bottom))+8-t};
  }
  function place2(){
    const a=area(),s=STEPS[at];
    say.hidden=hole.hidden=!!busy;
    // während Anna legt, ist nur zuzusehen
    if(busy){if(busy()){const n=at+1;busy=()=>false;setTimeout(()=>go(n),900)}return}
    hole.className=a?'':'none';
    const box=a||{l:innerWidth/2,t:innerHeight/2,w:0,h:0};
    Object.assign(hole.style,{left:box.l+'px',top:box.t+'px',width:box.w+'px',height:box.h+'px'});
    // die Blase daneben, wo sie weder die Ziele noch die Karten und Knöpfe verdeckt
    const W=say.offsetWidth,H=say.offsetHeight,gap=14,clamp=(v,max)=>Math.max(12,Math.min(v,max-12));
    let x=box.l+box.w/2-W/2,y=box.t+box.h/2-H/2;
    if(a){
      const keep=q(s.at+', #stage .card, #line>*, #playrow>*, #after button, #who span')
        .map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);
      const mid=box.l+box.w/2-W/2,half=box.t+box.h/2-H/2;
      const spots=[[mid,box.t+box.h+gap],[mid,box.t-gap-H],[box.l-gap-W,half],[box.l+box.w+gap,half],
        [12,70],[innerWidth-W-12,70],[12,innerHeight-H-12],[innerWidth-W-12,innerHeight-H-12],[innerWidth/2-W/2,12],[innerWidth/2-W/2,innerHeight-H-12]]
        .map(([l,t])=>[clamp(l,innerWidth-W),clamp(t,innerHeight-H)]);
      const hidden=([l,t])=>keep.reduce((sum,r)=>sum+Math.max(0,Math.min(l+W,r.right+6)-Math.max(l,r.left-6))*Math.max(0,Math.min(t+H,r.bottom+6)-Math.max(t,r.top-6)),0);
      [x,y]=spots.reduce((best,p)=>hidden(p)<hidden(best)?p:best);
    }
    say.style.left=clamp(x,innerWidth-W)+'px';say.style.top=clamp(y,innerHeight-H)+'px';
    if(s.done?.())go(at+1);
  }
  // nur antippen lassen, was gerade dran ist
  const allowed=e=>say.contains(e.target)||e.target.closest?.('#theme')||
    !busy&&STEPS[at]?.use&&q(STEPS[at].at).some(x=>x.contains(e.target));
  for(const type of ['pointerdown','click'])addEventListener(type,e=>{
    // vom Programm ausgelöste Klicks sind keine Eingabe
    if(e.isTrusted&&!allowed(e)){e.stopImmediatePropagation();e.preventDefault()}
  },true);

  go(0);
  const frame=()=>{place2();requestAnimationFrame(frame)};frame();
});
