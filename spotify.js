// Ist das Spotify-Kontingent aufgebraucht, fragt Openster eine Weile nur noch das Nötige zum Abspielen an (me/player…):
// keine Playlists, keine Suche. So wird die Sperre nicht noch länger.
const spotifyPaused=()=>+localStorage.quotaPause>Date.now();
const spotifyClock=t=>{const d=new Date(t);return (d.toDateString()==new Date().toDateString()?'':d.toLocaleDateString('de-DE',{weekday:'long'})+' ')+
  'etwa '+d.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'})+' Uhr'};
const spotifyQuotaError=()=>Object.assign(Error('Spotify-Kontingent aufgebraucht. Bis '+spotifyClock(+localStorage.quotaPause)+
  ' fragt Openster keine Playlists und Songs mehr ab. Abspielen geht weiter.'),{status:429,quota:true});
// vor jeder Anfrage, die nicht zum Abspielen gehört
function spotifyCheck(){if(spotifyPaused())throw spotifyQuotaError()}

// Spotify sagt bei 429, ob nur kurz gebremst wird oder das Kontingent aufgebraucht ist, und manchmal auch, wie lange
async function spotifyBremse(r){
  const quota=/QUOTA_EXCEEDED/.test(await r.text().catch(()=>''));
  const wait=+r.headers.get('Retry-After')||0;
  if(quota){
    // ohne Angabe: drei Stunden Ruhe, dann ein neuer Versuch
    localStorage.quotaPause=Math.max(+localStorage.quotaPause||0,Date.now()+(wait||3*3600)*1000);
    return Object.assign(spotifyQuotaError(),{wait});
  }
  const text='Spotify bremst kurz wegen zu vieler Anfragen.'+(wait?' Weiter geht es ab '+spotifyClock(Date.now()+wait*1000)+'.':' Versuch es in ein paar Minuten nochmal.');
  return Object.assign(Error(text),{status:429,quota,wait});
}

// Die eigene Playlist-Liste brauchen Spiel, Karten- und Mix-Seite. Damit neue Playlists sofort da sind, wird beim Öffnen
// nachgesehen, aber sparsam: eine Anfrage für die ersten 50 (neue stehen bei Spotify vorn). Die ganze Liste gibt es nur,
// wenn die sich nicht erklären lässt (gelöscht, viele neue) oder einmal am Tag.
// get ist die jeweilige Abfrage der Seite. Klappt das Holen nicht, gilt die Liste vom letzten Mal
async function spotifyPlaylists(get){
  let kept=null;try{kept=JSON.parse(localStorage.playlists||'null')}catch(e){}
  const old=kept?.v==3?kept:null;
  // direkt nacheinander geöffnete Seiten fragen nicht doppelt
  if(old&&Date.now()-old.at<30e3)return old.list;
  try{
    const page=offset=>get(`me/playlists?limit=50&offset=${offset}`);
    const first=await page(0);
    let me=old?.me,full=old?.full,list;
    const entry=l=>({id:l.id,name:l.name,mine:l.owner.id==me||!!l.collaborative});
    const top=first.items.filter(Boolean);
    const fresh=old?top.filter(l=>!old.list.some(k=>k.id==l.id)).length:0;
    if(old&&Date.now()-full<24*3600e3&&first.total==old.total+fresh){
      list=[...top.map(entry),...old.list.filter(k=>!top.some(l=>l.id==k.id))];
    }else{
      me=(await get('me')).id;full=Date.now();list=top.map(entry);
      for(let d=first,offset=50;d.next;offset+=50){d=await page(offset);list.push(...d.items.filter(Boolean).map(entry))}
    }
    try{localStorage.playlists=JSON.stringify({v:3,at:Date.now(),full,total:first.total,me,list})}catch(e){}
    return list;
  }catch(e){if(kept)return kept.list;throw e}
}
// nach dem Anlegen einer Playlist gleich neu holen (die alte Liste bleibt als Rückfall)
function spotifyPlaylistsChanged(){
  try{localStorage.playlists=JSON.stringify({...JSON.parse(localStorage.playlists),at:0})}catch(e){}
}
