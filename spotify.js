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

// Die eigene Playlist-Liste brauchen Spiel, Karten- und Mix-Seite: einmal holen, zehn Minuten gemeinsam nutzen.
// get ist die jeweilige Abfrage der Seite. Klappt das Holen nicht, gilt die Liste vom letzten Mal
async function spotifyPlaylists(get){
  let kept=null;try{kept=JSON.parse(localStorage.playlists||'null')}catch(e){}
  if(kept?.v==2&&Date.now()-kept.at<10*60e3)return kept.list;
  try{
    const me=(await get('me')).id,list=[];
    for(let offset=0;;offset+=50){
      const d=await get(`me/playlists?limit=50&offset=${offset}`);
      for(const l of d.items.filter(Boolean))list.push({id:l.id,name:l.name,mine:l.owner.id==me||!!l.collaborative});
      if(!d.next)break;
    }
    try{localStorage.playlists=JSON.stringify({v:2,at:Date.now(),list})}catch(e){}
    return list;
  }catch(e){if(kept)return kept.list;throw e}
}
// nach dem Anlegen einer Playlist gleich neu holen (die alte Liste bleibt als Rückfall)
function spotifyPlaylistsChanged(){
  try{localStorage.playlists=JSON.stringify({...JSON.parse(localStorage.playlists),at:0})}catch(e){}
}
