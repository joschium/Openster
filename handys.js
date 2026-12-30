// Spiel mit Handys: das iPad bleibt der Chef. Die Handys zeigen den Stand und schicken nur Wünsche,
// die hier nach den Spielregeln geprüft werden. Läuft nach dem Skript in spiel.html und nutzt dessen Funktionen.

// ---------- Antworten prüfen: fast richtig zählt ----------
const Antwort=(()=>{
  const letters=s=>s.replace(/[^\p{L}\p{N}]/gu,'');
  const plain=s=>{
    const t=String(s).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/ß/g,'ss');
    // Artikel und „und“ zählen nicht mit, außer es bliebe nichts übrig
    return letters(t.replace(/&|\b(and|und)\b/g,' ').replace(/\b(the|die|der|das|a)\b/g,' '))||letters(t);
  };
  // mit und ohne Klammerzusatz, ohne „- Remastered“ und Ähnliches
  const forms=s=>[s,short(s),short(s).replace(/[([][^)\]]*[)\]]/g,' '),String(s).replace(/\s[-–]\s.*$/,'')].map(plain).filter(Boolean);
  function distance(a,b){
    let row=[...Array(b.length+1).keys()];
    for(let i=1;i<=a.length;i++){
      const next=[i];
      for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]!=b[j-1]));
      row=next;
    }
    return row[b.length];
  }
  // ein Tippfehler je fünf Zeichen ist erlaubt
  const near=(a,b)=>a==b||distance(a,b)<=Math.floor(Math.max(a.length,b.length)/5);
  const title=(guess,real)=>forms(guess).some(g=>forms(real).some(r=>near(g,r)));
  function artist(guess,real){
    const names=[real,...String(real).split(/,| & | \+ | feat\.? | x /i)];
    // beim Interpreten reicht auch der Nachname
    for(const n of names.slice()){const words=n.trim().split(/\s+/);if(words.length>1&&words.at(-1).length>3)names.push(words.at(-1))}
    const tried=[guess,...String(guess).split(/,| & | \+ | feat\.? /i)];
    return tried.some(g=>names.some(n=>forms(g).some(a=>forms(n).some(b=>near(a,b)))));
  }
  return (g,song)=>{
    const check=(t,a)=>({title:t,artist:a,titleOk:title(t||'',song.title),artistOk:artist(a||'',song.artist)});
    const hits=x=>x.titleOk+x.artistOk;
    // Titel und Interpret in die falschen Felder getippt: dann zählt es vertauscht
    const asTyped=check(g.title,g.artist),swapped=check(g.artist,g.title),best=hits(swapped)>hits(asTyped)?swapped:asTyped;
    return {...best,ok:best.titleOk&&best.artistOk,yearOk:+g.year==song.year};
  };
})();

(()=>{
  const code=()=>Array.from({length:5},()=>pickOne('ABCDEFGHJKMNPQRSTUVWXYZ23456789')).join('');
  let on=localStorage.handys=='1',room=localStorage.room||'',stream,ready=false,sent,timer;
  const seats=()=>stored('seats','{}');
  const lobbyNames=()=>[...$('names').children].map((i,n)=>i.value.trim()||'Person '+(i.dataset.nr||n+1));
  const joinURL=()=>new URL('handy.html?r='+room,location.href).href;
  const same=(a,b)=>a.trim().toLowerCase()==b.trim().toLowerCase();
  // welche Handys die Seite gerade offen haben: sie melden sich alle zehn Sekunden
  const here=new Map();
  const present=()=>Object.entries(seats()).filter(([uid])=>Date.now()-here.get(uid)<25000).map(([,name])=>name);

  // ---------- Auswahl im Start-Bildschirm ----------
  const mode=el('div','chips');mode.id='mode';
  const lobby=el('div');lobby.id='lobby';lobby.hidden=true;
  lobby.innerHTML='<button type="button" class="qr" aria-label="QR-Code größer zeigen"></button><p class="who" role="status"></p>';
  const buttons=['Nur dieses Gerät','Mit Handys'].map((text,i)=>{
    const b=el('button','',text);b.type='button';b.onclick=()=>pick(!!i);mode.append(b);return b;
  });
  $('s1').prepend(mode);$('s1').after(lobby);
  const roomButton=el('button','link','QR-Code');roomButton.id='roomBtn';roomButton.hidden=true;
  const overlay=el('div');overlay.id='roomBox';overlay.hidden=true;
  overlay.innerHTML='<div><div class="qr"></div><p>Mit Openster oder der Handykamera scannen.</p><p class="who" role="status"></p><button type="button">Schließen</button></div>';
  $('game').append(roomButton);document.body.append(overlay);
  roomButton.onclick=lobby.querySelector('button').onclick=()=>overlay.hidden=false;
  overlay.onclick=e=>{if(e.target==overlay||e.target.tagName=='BUTTON')overlay.hidden=true};

  // derselbe Look wie auf den gedruckten Karten: runde Punkte, runde Ecken, außen Plattenrillen
  function disc(value){
    const m=new QRCode(document.createElement('div'),{text:value,correctLevel:QRCode.CorrectLevel.M})._oQRCode;
    const n=m.getModuleCount(),u=31/n,o=-15.5,eye=(y,x)=>(y<7&&x<7)||(y<7&&x>=n-7)||(y>=n-7&&x<7);
    let svg=[24,24.9,25.8,26.7,27.6].map((r,i)=>`<circle r="${r}" fill="none" stroke="#000" stroke-width="${.12+i*.07}"/>`).join('');
    for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m.isDark(y,x)&&!eye(y,x))svg+=`<circle cx="${o+(x+.5)*u}" cy="${o+(y+.5)*u}" r="${u*.46}"/>`;
    for(const [x,y] of [[0,0],[n-7,0],[0,n-7]]){
      const X=o+x*u,Y=o+y*u;
      svg+=`<rect x="${X+u/2}" y="${Y+u/2}" width="${6*u}" height="${6*u}" rx="${1.8*u}" fill="none" stroke="#000" stroke-width="${u}"/><rect x="${X+2*u}" y="${Y+2*u}" width="${3*u}" height="${3*u}" rx="${u}"/>`;
    }
    return `<svg viewBox="-28.5 -28.5 57 57" role="img" aria-label="QR-Code zum Mitspielen" fill="#000">${svg}</svg>`;
  }
  let qrLoading;
  async function drawQR(){
    if(!room)return;
    qrLoading||=new Promise((ok,fail)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';s.onload=ok;s.onerror=fail;document.head.append(s)});
    try{await qrLoading}catch(e){qrLoading=null;return}
    for(const box of document.querySelectorAll('#lobby .qr,#roomBox .qr')){
      if(box.dataset.room==room)continue;
      const code=disc(joinURL()),fill=()=>box.innerHTML=code;
      box.dataset.room=room;
      // die leere Platte dreht sich auf den Code um
      // nur nach dem Umschalten drehen; beim Öffnen der Seite steht der Code einfach da
      if(box.closest('#lobby')&&flipNext){flipNext=false;flip(box,fill,box)}else fill();
    }
  }
  function show(){
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',!!i==on));
    lobby.hidden=!on;$('setup').classList.toggle('phones',on);roomButton.hidden=!on||!ready;
    if(!on)overlay.hidden=true;
    mark();
    lobby.querySelector('.who').textContent=!Netz.cfg()?'Noch nicht eingerichtet: Es fehlt der Zugang zur Datenbank.':
      !ready?'Verbinde …':'Zum Mitspielen scannen';
  }
  // wer mit dem Handy dabei ist, bekommt das Zeichen ans Namensschild
  function mark(){
    const joined=on?present():[],names=lobbyNames();
    overlay.querySelector('.who').textContent=joined.length?'Startklar: '+joined.join(', '):'';
    [...$('names').children].forEach((plate,i)=>{
      const yes=joined.some(n=>same(n,names[i]));
      plate.classList.toggle('ready',yes);
      if(yes)plate.setAttribute('aria-label',names[i]+', startklar');else plate.removeAttribute('aria-label');
    });
  }
  $('names').addEventListener('input',mark);
  setInterval(mark,3000);
  new MutationObserver(mark).observe($('names'),{childList:true});
  // erst halb wegdrehen, tauschen, dann die andere Seite herdrehen
  function flip(from,swap,to){
    if(!from.offsetWidth||matchMedia('(prefers-reduced-motion:reduce)').matches)return swap();
    const turn=a=>({transform:`perspective(900px) rotateY(${a}deg)`});
    from.animate([turn(0),turn(90)],{duration:220,easing:'ease-in',fill:'forwards'});
    setTimeout(()=>{
      from.getAnimations().forEach(x=>x.cancel());swap();
      to.animate([turn(-90),turn(0)],{duration:280,easing:'ease-out'});
    },220);
  }
  let flipNext=false;
  function pick(value){
    if(value==on)return;
    flipNext=value;
    const box=lobby.querySelector('.qr'),plate=$('mitte');
    // ist der Code noch nicht da, sieht die leere Fläche aus wie die Platte und dreht sich erst später
    if(value&&!box.querySelector(':scope>:not(.cross)'))return choose(value);
    flip(value?plate:box,()=>choose(value),value?box:plate);
  }
  function choose(value){
    on=value;localStorage.handys=value?'1':'';
    if(on)open();else{stream?.close();stream=null;ready=false}
    show();
  }

  async function open(){
    show();
    if(!Netz.cfg()||stream)return;
    try{
      const me=await Netz.signIn();
      room||=code();
      // gehört der Code schon jemandem, wird ein neuer gewürfelt
      await Netz.put(`rooms/${room}/host`,me.uid).catch(e=>{
        if(e.status!=401)throw e;
        room=code();return Netz.put(`rooms/${room}/host`,me.uid);
      });
      if(room!=localStorage.room){localStorage.room=room;localStorage.seats='{}'}
      if(!on||stream)return;
      stream=Netz.listen(`rooms/${room}/act`,handle);
      ready=true;sent=null;show();drawQR();netSync();
    }catch(e){say(e.message);lobby.querySelector('.who').textContent=e.message;setTimeout(()=>{if(on&&!ready)open()},5000)}
  }

  // ---------- Stand an die Handys ----------
  // der laufende Song geht erst nach dem Umdrehen hinaus, damit niemand spicken kann
  function snapshot(){
    const names=G?G.players.map(p=>p.name):lobbyNames(),mine={};
    // läuft das Spiel gerade sichtbar auf dem iPad? Nur dann bietet das Handy „Zurück zum Spiel“ an
    const running=!!G&&!$('game').hidden&&!document.hidden&&G.phase!='won';
    for(const [uid,name] of Object.entries(seats())){const k=names.findIndex(n=>same(n,name));if(k>=0)mine[uid]=k}
    if(!G)return {on:false,phase:'lobby',seats:mine,players:names.map(name=>({name}))};
    const card=c=>({year:c.year,artist:c.artist,title:short(c.title)});
    const open=G.phase=='shown'||G.phase=='won';
    return {on:running,phase:G.phase,seats:mine,round:G.round||0,turn:G.turn,slot:G.slot!=null,lies:G.slot,bets:G.bets||[],picking:G.picking,
      players:G.players.map(p=>({name:p.name,tokens:p.tokens,cards:p.cards.map(card)})),
      answered:(G.guesses||[]).map(g=>g.k),
      ...open&&G.song?{result:{song:card(G.song),right:G.right,thief:G.thief,bonus:G.bonus??null,value:G.value??1,winner:G.winner,
        guesses:(G.guesses||[]).map(g=>({k:g.k,title:g.title,artist:g.artist,year:g.year,...Antwort(g,G.song)}))}}:{}};
  }
  async function send(){
    if(!on||!ready)return;
    const next=JSON.stringify(snapshot());
    if(next==sent)return;
    sent=next;
    // mit Uhrzeit: bleibt das Lebenszeichen aus, gilt das Spiel als beendet
    try{await Netz.put(`rooms/${room}/state`,JSON.stringify({...JSON.parse(next),at:Date.now()}))}
    catch(e){sent=null;say('Die Handys sind gerade nicht erreichbar.');clearTimeout(timer);timer=setTimeout(send,3000)}
  }
  window.netSync=()=>{if(on&&ready){clearTimeout(timer);timer=setTimeout(send,120)}};
  setInterval(()=>{if(!document.hidden&&!$('game').hidden){sent=null;netSync()}},20000);
  // beim Weglegen sofort melden, für einen Zeitgeber ist es dann oft zu spät
  document.addEventListener('visibilitychange',()=>send());
  addEventListener('pagehide',()=>send());

  // ---------- Wünsche der Handys ----------
  const done=new Set();
  function handle(tree){
    const list=Object.entries(tree||{}).flatMap(([uid,all])=>Object.entries(all||{}).map(([id,a])=>({uid,id,a})));
    // die Schlüssel sind nach Eingangszeit sortiert: wer zuerst tippt, kommt zuerst dran
    list.sort((x,y)=>x.id<y.id?-1:1);
    for(const {uid,id,a} of list){
      if(done.has(id))continue;
      done.add(id);
      try{act(uid,a||{})}catch(e){console.error(e)}
      Netz.del(`rooms/${room}/act/${uid}/${id}`).catch(()=>{});
    }
  }
  const text=x=>String(x??'').slice(0,80).trim();
  function join(uid,name){
    name=text(name).slice(0,20);if(!name)return;
    const names=G?G.players.map(p=>p.name):lobbyNames();
    let k=names.findIndex(n=>same(n,name));
    if(k<0){
      if(G)return; // im laufenden Spiel nur vorhandene Namen
      const free=[...$('names').children].find(i=>!i.value.trim());
      if(free)free.value=name;else if($('names').children.length<8)addName(name);else return;
    }
    const all=seats();
    for(const [other,n] of Object.entries(all))if(same(n,name))delete all[other];
    all[uid]=k<0?name:names[k];
    localStorage.seats=JSON.stringify(all);
    show();
  }
  function act(uid,a){
    if(a.type=='gone'){here.delete(uid);return mark()}
    here.set(uid,Date.now());
    if(a.type=='here')return mark();
    if(a.type=='join'){join(uid,a.name);return netSync()}
    if(!G)return;
    const name=seats()[uid],k=G.players.findIndex(p=>name&&same(p.name,name));
    if(k<0||a.round!=(G.round||0))return;
    if(a.type=='joker'&&k==G.turn)return joker().then(netSync);
    if(G.phase!='guess')return;
    if(a.type=='guess'){
      G.guesses||=[];
      if(!G.guesses.some(g=>g.k==k))G.guesses.push({k,title:text(a.title),artist:text(a.artist),year:+a.year||null});
      save();
    }
    if(a.type=='bet'&&k!=G.turn&&G.slot!=null&&G.picking==null&&!G.bets.some(b=>b.p==k))challenge(k);
    // nur den eigenen Einspruch: wer gerade eine Stelle sucht, bleibt dabei
    if(a.type=='withdraw'&&G.bets.some(b=>b.p==k)){G.bets=G.bets.filter(b=>b.p!=k);save();render()}
    if(a.type=='cancel'&&G.picking==k){G.picking=null;save();render()}
    if(a.type=='slot'&&G.picking==k&&Number.isInteger(a.slot)&&a.slot>=0&&a.slot<=G.players[G.turn].cards.length)placeBet(a.slot);
    netSync();
  }

  // beim Umdrehen: den Token bekommt, wer dran war, sonst die schnellste andere Person mit richtiger Antwort
  window.netScore=()=>{
    const list=(G.guesses||[]).map(g=>({...g,...Antwort(g,G.song)}));
    // Titel und Interpret: 1 Token, mit genauem Jahr dazu 1½, nur der Interpret ½, alles andere nichts
    const value=g=>g.titleOk&&g.artistOk?g.yearOk?1.5:1:g.artistOk?.5:0;
    G.exact=list.filter(g=>g.yearOk).map(g=>g.k);
    if(G.phase=='shown'&&G.bonus==null){
      // wer beides wusste, geht vor; dann wer dran war, dann wer zuerst abgeschickt hat
      const full=list.filter(g=>g.ok),pool=full.length?full:list.filter(g=>g.artistOk);
      const w=pool.find(g=>g.k==G.turn)||pool[0];
      if(w){G.bonus=w.k;G.value=value(w);G.players[w.k].tokens+=G.value}
    }
    // mit dem, was abgeschickt wurde: so lässt sich nachsehen, ob die Prüfung stimmt
    const part=(label,ok,value)=>`${label} ${ok?'✓':'✗'} ${value?`„${value}“`:'(leer)'}`;
    return list.map(g=>`${G.players[g.k].name}: ${part('Titel',g.titleOk,g.title)}, ${part('Interpret',g.artistOk,g.artist)}${g.year?`, Jahr ${g.yearOk?'✓':'✗'} ${g.year}`:''}`).join('\n');
  };

  $('names').addEventListener('input',()=>netSync());
  for(const id of ['more','less'])$(id).addEventListener('click',()=>netSync());
  show();
  if(on)open();
})();
