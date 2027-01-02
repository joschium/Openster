// Erklärtouren (…?tour): die echten Seiten mit ausgedachtem Inhalt, ohne etwas zu speichern.
// Sprechblasen zeigen, was als Nächstes zu tun ist.
(()=>{
if(!/[?&]tour\b/.test(location.search))return;
const q=s=>[...document.querySelectorAll(s)];
// so heißt das Gerät in der Hand (iPads geben sich als Mac aus)
const gadget=navigator.maxTouchPoints>1&&/iPad|Macintosh/.test(navigator.userAgent)?'das iPad':/Android(?!.*Mobile)/.test(navigator.userAgent)?'das Tablet':'das Handy';
const song=(year,artist,title,uri)=>({year,spotify:year,artist,first:artist,title,sure:true,uri:uri||'spotify:track:tour'+year});

// Echter Ton, wenn Spotify verbunden ist: den Song suchen (einmal, dann gemerkt). Sonst bleibt es still
async function find(artist,title,get){
  let known={};try{known=JSON.parse(localStorage.toururis||'{}')}catch(e){}
  const name=artist+'|'+title;
  if(known[name]||!localStorage.refresh||window.spotifyPaused?.())return known[name];
  try{
    const d=await get('search?type=track&limit=1&q='+encodeURIComponent(`track:${title} artist:${artist}`));
    const uri=d.tracks.items[0]?.uri;
    if(uri){known[name]=uri;localStorage.toururis=JSON.stringify(known)}
    return uri;
  }catch(e){}
}
const sound=localStorage.refresh?'Die Songs spielen über dein Spotify.':'Ohne Spotify-Verbindung bleibt es still.';
// hochkant liegt die Zeitleiste untereinander
const up=()=>getComputedStyle(document.getElementById('line')).flexDirection=='column';

function tour(STEPS,quiet){
  const style=document.createElement('style');
  style.textContent=`#tourHole{position:fixed;z-index:60;border-radius:18px;pointer-events:none;box-shadow:0 0 0 3px #d9a54c,0 0 0 200vmax rgba(20,17,13,.55);transition:left .35s,top .35s,width .35s,height .35s}
#tourHole.none{box-shadow:0 0 0 200vmax rgba(20,17,13,.55)}
#tourSay{position:fixed;z-index:62;box-sizing:border-box;width:min(380px,calc(100vw - 24px));padding:18px 20px 14px;border-radius:20px;background:#fffdf8;color:#1f1d1b;box-shadow:0 18px 40px rgba(0,0,0,.35);text-align:left;font:18px/1.45 system-ui,sans-serif}
#tourSay{opacity:0;pointer-events:none}
#tourSay.on{opacity:1;pointer-events:auto;transition:opacity .25s,left .3s,top .3s}
#tourSay h3{margin:0 0 4px;font-size:21px}#tourSay p{margin:0}
#tourSay footer{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px}
#tourSay footer button,#tourSay footer a{font:inherit;font-size:16px;font-weight:600;border:0;margin:0;padding:9px 18px;border-radius:99px;background:#1f1d1b;color:#f4efe6;text-decoration:none;box-shadow:none}
#tourSay footer .quit{padding:9px 0;background:none;color:#6d675e;text-decoration:underline}`;
  const hole=document.createElement('div'),say=document.createElement('div');
  hole.id='tourHole';say.id='tourSay';say.setAttribute('role','dialog');say.setAttribute('aria-live','polite');
  document.head.append(style);document.body.append(hole,say);

  let at=-1,busy=null,started=0,words;
  function go(n){
    at=n;busy=null;placed=null;still=started=performance.now();const s=STEPS[at];
    say.classList.remove('on');
    s.enter?.();
    // liegt das Ziel außerhalb des Bildschirms, dorthin rollen
    const first=s.at&&q(s.at)[0];
    if(first){const r=first.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)first.scrollIntoView({block:r.height>innerHeight*.6?'start':'center'})}
    const value=x=>typeof x=='function'?x():x;
    say.textContent='';
    const h=document.createElement('h3'),p=document.createElement('p'),foot=document.createElement('footer');
    // beim Drehen kann sich der Wortlaut ändern (oben/unten statt links/rechts)
    words=()=>{
      const t=value(s.title),x=value(s.text);
      if(h.textContent!=t||p.textContent!=x){h.textContent=t;p.textContent=x;placed=null}
    };
    words();
    const link=(text,href,cls)=>{const a=document.createElement('a');a.textContent=text;a.href=href;a.className=cls||'';return a};
    if(s.end)foot.append(link(...s.back,'quit'),link(...s.end));
    else{
      const stop=link('Beenden','./','quit');stop.onclick=()=>quiet?.();foot.append(stop);
      if(s.next){
        const b=document.createElement('button');b.type='button';b.textContent=s.next;
        b.onclick=()=>{if(s.leave){busy=s.wait;s.leave()}else go(at+1)};
        foot.append(b);
      }
    }
    say.append(h,p,foot);
  }

  // die sichtbaren Ziele als ein Rechteck
  function area(){
    const list=STEPS[at].at?q(STEPS[at].at):[];
    const boxes=list.map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);
    if(!boxes.length)return null;
    const l=Math.min(...boxes.map(r=>r.left))-8,t=Math.min(...boxes.map(r=>r.top))-8;
    return {l,t,w:Math.max(...boxes.map(r=>r.right))+8-l,h:Math.max(...boxes.map(r=>r.bottom))+8-t};
  }
  // was die Blase nicht verdecken soll
  const covered=s=>s.at?q(s.at+', #stage .card, #line>*, #playrow>*, #after button, #who span').map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height):[];
  // kleines Wackeln (Play-Knopf, Karte) zählt nicht als Bewegung
  const close=(x,y)=>x&&y&&x.length==y.length&&x.every((v,i)=>Math.abs(v-y[i])<16);
  let seen,still=0,placed;
  function place2(){
    const s=STEPS[at];
    // solange in einer Karte getippt wird, bleibt die Blase klein oben stehen, mit „Weiter“ in Reichweite
    const typing=document.activeElement?.isContentEditable,text=say.querySelector('p');
    say.hidden=!!busy;hole.hidden=!!busy||typing;
    if(text)text.hidden=typing;
    if(typing){
      placed=null;
      // über der Tastatur sichtbar und nie auf dem Feld, in dem man schreibt
      const view=window.visualViewport,top=(view?.offsetTop||0)+12,field=document.activeElement.getBoundingClientRect(),H=say.offsetHeight;
      say.style.left=Math.max(12,(innerWidth-say.offsetWidth)/2)+'px';
      say.style.top=(field.top<top+H+10?field.bottom+16:top)+'px';
      say.classList.add('on');
      return;
    }
    // während Anna legt, ist nur zuzusehen
    if(busy){if(busy()){const n=at+1;busy=()=>false;setTimeout(()=>go(n),900)}return}
    if(s.done?.())return go(at+1);
    words();
    // beim Ziehen bleibt alles liegen
    if(document.documentElement.classList.contains('dragging'))return;
    const a=area(),keep=covered(s),box=a||{l:innerWidth/2,t:innerHeight/2,w:0,h:0};
    const now=performance.now(),sig=[innerWidth,innerHeight,box.l,box.t,box.w,box.h,...keep.flatMap(r=>[r.left,r.top])];
    if(!close(sig,seen)){seen=sig;still=now}
    // erst wenn eine Viertelsekunde Ruhe ist, spätestens nach anderthalb
    // manche Schritte warten länger, weil noch eine Karte unterwegs ist
    const calm=s.calm||450;
    if(close(sig,placed)||now-still<calm&&(placed||now-started<2200+calm))return;
    // kann seit Beginn des Schritts aus dem Bild gerutscht sein (neue Zeilen darüber): erst hinrollen
    const lead=s.at&&q(s.at)[0]?.getBoundingClientRect();
    if(lead&&lead.height<innerHeight*.8&&(lead.top<0||lead.bottom>innerHeight)){q(s.at)[0].scrollIntoView({block:'center'});still=now;return}
    placed=sig;
    hole.className=a?'':'none';
    Object.assign(hole.style,{left:box.l+'px',top:box.t+'px',width:box.w+'px',height:box.h+'px'});
    // die Blase daneben, wo sie weder die Ziele noch die Karten und Knöpfe verdeckt
    const W=say.offsetWidth,H=say.offsetHeight,gap=14,clamp=(v,max)=>Math.max(12,Math.min(v,max-12));
    let x=box.l+box.w/2-W/2,y=box.t+box.h/2-H/2;
    if(a){
      const mid=box.l+box.w/2-W/2,half=box.t+box.h/2-H/2;
      const spots=[[mid,box.t+box.h+gap],[mid,box.t-gap-H],[box.l-gap-W,half],[box.l+box.w+gap,half],
        [12,70],[innerWidth-W-12,70],[12,innerHeight-H-12],[innerWidth-W-12,innerHeight-H-12],[innerWidth/2-W/2,12],[innerWidth/2-W/2,innerHeight-H-12]]
        .map(([l,t])=>[clamp(l,innerWidth-W),clamp(t,innerHeight-H)]);
      const hidden=([l,t])=>keep.reduce((sum,r)=>sum+Math.max(0,Math.min(l+W,r.right+6)-Math.max(l,r.left-6))*Math.max(0,Math.min(t+H,r.bottom+6)-Math.max(t,r.top-6)),0);
      [x,y]=spots.reduce((best,p)=>hidden(p)<hidden(best)?p:best);
    }
    say.style.left=clamp(x,innerWidth-W)+'px';say.style.top=clamp(y,innerHeight-H)+'px';
    say.classList.add('on');
  }
  // nur antippen lassen, was gerade dran ist
  const allowed=e=>say.contains(e.target)||e.target.closest?.('#theme, .peek, #playrow [aria-label="Von vorn"], #playrow #toggle[aria-label="Pause"], #playrow #toggle[aria-label="Weiter"]')||
    !busy&&STEPS[at]?.use&&q(STEPS[at].at).some(x=>x.contains(e.target));
  for(const type of ['pointerdown','click'])addEventListener(type,e=>{
    // vom Programm ausgelöste Klicks sind keine Eingabe
    if(!e.isTrusted)return;
    // ein Tipp woandershin beendet das Schreiben, auch wenn er sonst gesperrt ist
    const field=document.activeElement;
    if(field?.isContentEditable&&!field.contains(e.target))field.blur();
    if(!allowed(e)){e.stopImmediatePropagation();e.preventDefault()}
  },true);

  go(0);
  const frame=()=>{place2();requestAnimationFrame(frame)};frame();
}

// ---------- Spiel am iPad ----------
function game(){
  const song=(year,artist,title)=>({year,spotify:year,artist,first:artist,title,sure:true,uri:'spotify:track:tour'+year});
  // statt Playlist ausgedachte Songs; die vier gezogenen werden bei Spotify gesucht, damit man sie hört
  const queue=[song(1996,'Spice Girls','Wannabe'),song(1976,'ABBA','Dancing Queen'),song(1984,'Prince','Purple Rain'),song(1991,'Nirvana','Come as You Are'),song(1987,'Whitney Houston','I Wanna Dance with Somebody'),song(2002,'Shakira','Whenever, Wherever')];
  const all=queue.length;
  const found=queue.map(async x=>{x.uri=await find(x.artist,x.title,api)||x.uri});
  draw=async()=>{const n=all-queue.length,x=queue.shift();await found[n];return x};
  const real={play,pause};
  // klappt der Ton nicht, läuft die Runde still weiter
  play=async uri=>{
    if(uri?.includes(':tour')||!localStorage.refresh)return;
    await Promise.race([real.play(uri),new Promise(ok=>setTimeout(ok,6000))]).catch(()=>{});
  };
  pause=()=>{if(device)return real.pause();playing=false};
  $('autoturn').checked=false;
  G={v:2,players:[
    {name:'Ben',cards:[song(1983,'Nena','99 Luftballons')],tokens:2,side:'b'},
    {name:'Anna',cards:[song(1975,'Queen','Bohemian Rhapsody'),song(1999,'Lou Bega','Mambo No. 5')],tokens:2,side:'b'}],
    bets:[],picking:null,turn:0,phase:'ready',used:[],deck:[],strict:false,song:null,slot:null};
  ahead=null;render();

  const me=()=>G.players[0];
  // at: worauf gezeigt wird und was man antippen darf. next: Knopf zum Weiterlesen. done: sonst geht es von selbst weiter
  const STEPS=[
    {title:'Eine Proberunde',text:'Du bist jetzt Ben und spielst gegen Anna. '+sound,next:'Los'},
    {at:'#line .card',title:'Deine Zeitleiste',text:()=>'Jede Karte ist ein Song mit seinem Erscheinungsjahr. '+(up()?'Oben liegen die älteren, unten die neueren.':'Links liegen die älteren, rechts die neueren.')+' Die erste Karte bekommst du geschenkt.',next:'Weiter'},
    {at:'#others',title:'Alle im Blick',text:'Hier stehen für jede Person die Zahl ihrer Karten, ihre Token (die goldenen Punkte) und ihre Zeitleiste.',next:'Weiter'},
    {at:'#playrow #toggle',use:true,title:'Song abspielen',text:'Tipp auf Play. Du hörst den Song, siehst aber weder Titel noch Interpret.',done:()=>G.phase=='guess'},
    {at:'#stage .card, #line>*',use:true,title:'Wann erschien er?',text:()=>'Sagen wir, der Song klingt nach den Neunzigern, also neuer als 1983. Zieh die Karte mit dem Fragezeichen '+(up()?'unter':'rechts neben')+' die 1983 oder tipp dort auf das +.',done:()=>G.slot!=null},
    {at:'#line>*',calm:900,use:true,title:'Aufdecken',text:'Sicher? Dann tipp auf die gelegte Karte, um sie umzudrehen. Vorher kannst du sie noch verschieben.',done:()=>G.phase=='shown'},
    {at:'#line>*',title:()=>G.right?'Richtig!':'Leider falsch',text:()=>G.right?'Der Song ist von 1996. Die Karte bleibt in deiner Zeitleiste.':'Der Song ist von 1996, also neuer als 1983. Eine falsch gelegte Karte bekommst du nicht.',next:'Weiter'},
    {at:'#who',use:true,title:'Titel und Interpret',text:'Wenn du auch Titel und Interpret wusstest, tipp hier auf „Ben“. Dafür bekommst du den Token mit dem Fragezeichen.',next:'Weiter'},
    {at:'#after button',use:true,title:'Weiter geht’s',text:'Jetzt ist Anna an der Reihe. Tipp auf „Anna ist dran“.',done:()=>G.turn==1&&G.phase=='ready'},
    {title:'Anna spielt',text:'Auch Anna hört einen Song und legt ihre Karte. Schau zu.',next:'Zuschauen',
      leave:async()=>{await next();setTimeout(()=>place(2),900)},wait:()=>G.slot!=null},
    {at:'#seatBets button',use:true,title:'Einspruch!',text:'Anna hat den Song hinter 1999 eingeordnet. Er klingt aber nach den Siebzigern! Dagegen kannst du Einspruch erheben: Jede Person hat dafür ihren eigenen Token-Stapel. Tipp den von „Ben“ an und dann eine Lücke, oder zieh den obersten Token direkt hinein. Das kostet 1 Token.',done:()=>G.picking==0||G.bets.length>0},
    {at:'#line>*',use:true,title:'Wohin gehört er?',text:'Das ist Annas Zeitleiste. Tipp auf das + zwischen 1975 und 1999.',done:()=>G.bets.length>0},
    {at:'#line>*',use:true,title:'Aufdecken',text:'Jetzt wird Annas Karte umgedreht. Tipp darauf.',done:()=>G.phase=='shown'},
    {at:'#others',calm:1500,title:()=>G.thief==0?'Die Karte gehört dir':'Daneben',
      text:()=>G.thief==0?'Der Song ist von 1976. Anna lag falsch und du richtig, also wandert die Karte in deine Zeitleiste. Der Token ist trotzdem verbraucht, außer du kennst auch Titel und Interpret.':'Der Song ist von 1976. Dein Einspruch lag nicht richtig, der Token ist verbraucht, außer du kennst Titel und Interpret.',next:'Weiter'},
    {at:'#after button',use:true,title:'Du bist wieder dran',text:'Tipp auf „Ben ist dran“.',done:()=>G.turn==0&&G.phase=='ready'},
    {at:'#playrow .joker',use:true,title:'Die Joker-Karte',text:'Zum Ausprobieren bekommst du 5 Token. Damit kannst du statt zu raten eine Joker-Karte holen. Tipp darauf.',
      enter:()=>{me().tokens=5;render()},done:()=>me().tokens<5},
    {at:'#line>*',title:'Geschenkt',text:'Die Joker-Karte liegt von selbst an der richtigen Stelle. Sie hat die 5 Token gekostet, und du bist weiter an der Reihe.',next:'Weiter'},
    {at:'#playrow #toggle',use:true,title:'Noch ein Song',text:'Tipp auf Play.',done:()=>G.phase=='guess'},
    {at:'#playrow>*',use:true,title:'Während der Song läuft',text:'Links startet der Song von vorn, in der Mitte pausierst du. Rechts tauschst du ihn für 1 Token gegen einen anderen. Probier es aus.',next:'Weiter',
      enter:()=>{me().tokens=1;render(true)}},
    {title:'Das war’s',text:'So geht es reihum weiter. Wer zuerst 10 Karten in seiner Zeitleiste hat, gewinnt. Viel Spaß!',back:['Nochmal','spiel.html?tour'],end:['Spiel einrichten','spiel.html'],enter:()=>{pause()}}
  ];
  tour(STEPS,()=>pause());
}

// ---------- Spiel mit Karten: Karten machen ----------
function cards(){
  const demo=[[1975,'Queen','Bohemian Rhapsody'],[1983,'Nena','99 Luftballons'],[1996,'Spice Girls','Wannabe'],[1999,'Lou Bega','Mambo No. 5']]
    .map(([year,artist,title])=>({id:'4uLU6hMCjMI75M1A2tKUQC',year,artist,first:artist,title,film:''}));
  // ohne Verbindung bliebe die Liste leer und das Aufklappen führte zur Anmeldung
  if(localStorage.refresh&&(localStorage.scopes||'').includes('playlist-read-private'))$('pickbox').open=true;
  tour([
    {title:'So spielt ihr',text:'Zuerst macht ihr euch Karten. Beim Spielen spielt '+gadget+' die Songs dazu ab.',next:'Los'},
    {at:'#pickbox',title:'Welche Songs?',text:'Unter „Meine Playlists“ wählst du aus, welche Songs auf die Karten kommen. Dort kannst du auch einen neuen Mix erstellen.',next:'Weiter'},
    {at:'#out .page.back .card',use:true,title:'Deine Karten',text:'Jede Karte bekommt vorne einen QR-Code und hinten Interpret, Jahr und Titel. Hier siehst du vier Beispiele für Rückseiten. Probier es aus: Jeden Text kannst du antippen und ändern.',next:'Weiter',
      enter:()=>{render(demo);$('pickbox').open=false}},
    {at:'#dgbox summary',title:'Jahre prüfen',text:'Spotify nennt manchmal ein zu spätes Jahr. Hier kannst du die Jahre nachschlagen lassen. Fragliche Karten werden golden markiert.',next:'Weiter'},
    {at:'#out .page.back .card:nth-child(2)',use:true,title:'Unsichere Jahre',text:'Ist ein Jahr fraglich, wird die Karte golden. Tipp auf das vorgeschlagene Jahr, um es zu übernehmen, oder auf ✓, wenn das jetzige stimmt. Mit „Googeln“ kannst du selbst nachschauen.',next:'Weiter',
      enter:()=>{const c=q('.back .card')[1];c.querySelector('b').textContent=2004;mark(c,{best:1983,src:'Wikipedia'})}},
    {at:'#print',title:'Drucken',text:'Speichere die Karten als PDF und drucke sie beidseitig, an der langen Kante gespiegelt. Dann ausschneiden.',next:'Weiter zum Abspielen',
      leave:()=>location.href='./?tour'}
  ]);
}

// ---------- Spiel mit Karten: abspielen ----------
function scan(){
  $('setup').hidden=true;$('app').hidden=false;$('msg').textContent='';
  const get=async path=>{
    if(Date.now()>+localStorage.until)await (typeof fresh=='function'?fresh():token({grant_type:'refresh_token',refresh_token:localStorage.refresh}));
    const r=await fetch('https://api.spotify.com/v1/'+path,{headers:{Authorization:'Bearer '+localStorage.access}});
    if(!r.ok)throw Error();return r.json();
  };
  const found=find('Nena','99 Luftballons',get);
  let real=false,running=false;
  const show=on=>{running=on;setPlaying(on)};
  // statt der Kamera: Antippen tut so, als wäre eine Karte gescannt
  $('disc').onclick=async()=>{
    const uri=await found;show(true);
    if(uri)try{await play(uri.split(':')[2]);real=true}catch(e){say('')}
  };
  const control=$('toggle').onclick;
  $('toggle').onclick=()=>{if(real)return control?.();show(!running)};
  const quiet=()=>{if(real&&playing)$('toggle').click()};
  tour([
    {at:'#disc',use:true,title:'Karte scannen',text:'Zieh beim Spielen eine Karte, ohne die Rückseite anzusehen. Tipp auf die Platte und halte die Kamera auf den QR-Code. Zum Probieren genügt jetzt ein Tipp auf die Platte. '+sound,done:()=>$('disc').classList.contains('on')},
    {at:'#toggle',use:true,title:'Der Song läuft',text:'Titel und Interpret bleiben geheim. Hier kannst du pausieren und weiterhören.',next:'Weiter'},
    {title:'Jetzt am Tisch',text:'Wer dran ist, legt die Karte verdeckt in seine Zeitleiste und dreht sie dann um. Wie Einspruch und Token funktionieren, steht in den Regeln.',back:['Fertig','./'],end:['Regeln ansehen','regeln.html'],enter:quiet}
  ],quiet);
}

addEventListener('load',()=>{
  if(document.body.classList.contains('p-spiel'))game();
  else if(document.body.classList.contains('p-karten'))cards();
  else if(document.body.classList.contains('p-index'))scan();
});
})();
