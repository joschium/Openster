// Jahresprüfung mit Wikipedia, Wikidata, Discogs und MusicBrainz, für Karten und Spiel
const norm=s=>s.normalize('NFD').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const clean=s=>s.replace(/\s+-\s.*$/,'').replace(/\s*[([][^)\]]*[)\]]/g,'')||s;

// nur so lange warten, wie das Limit es verlangt
const last={};
const gate={};
function pace(key,alive){
  return gate[key]=(gate[key]||Promise.resolve()).then(async()=>{
    for(let w;alive()&&(w=(last[key]||0)-Date.now())>0;)await new Promise(r=>setTimeout(r,Math.min(w,500)));
    if(!alive())return false;
    last[key]=Date.now()+1050;
    return true;
  });
}

let wdPause=0;
async function wdYear(t){
  if(Date.now()<wdPause)return null;
  const q=x=>'"'+x.replace(/["\\\n]/g,' ')+'"';
  const query=`SELECT (MIN(YEAR(?d)) AS ?y) WHERE {
    SERVICE wikibase:mwapi { bd:serviceParam wikibase:endpoint "www.wikidata.org"; wikibase:api "EntitySearch"; mwapi:search ${q(clean(t.name))}; mwapi:language "en"; mwapi:limit "50". ?item wikibase:apiOutputItem mwapi:item. }
    ?item wdt:P175 ?artist; (wdt:P361|wdt:P1433|^wdt:P658)?/wdt:P577 ?d.
    ?artist rdfs:label|skos:altLabel ?name.
    FILTER(LANG(?name) IN ("en","mul") && LCASE(STR(?name))=LCASE(${q(t.artists[0].name)}))
  }`;
  try{
    const r=await fetch('https://query.wikidata.org/sparql?format=json&query='+encodeURIComponent(query),{signal:AbortSignal.timeout(8000)});
    if(r.status==429)wdPause=Date.now()+60000;
    if(!r.ok)return null;
    const y=parseInt((await r.json()).results.bindings[0]?.y?.value);
    return y>1900?y:null;
  }catch(e){return null}
}

// Wikipedia: Jahr aus der Infobox des Songs, nur wenn Titel und Interpret passen
let wpPause=0;
async function wpGet(params,lang='en'){
  for(let n=0;n<2;n++){
    if(wpPause>Date.now())await new Promise(w=>setTimeout(w,wpPause-Date.now()));
    const r=await fetch(`https://${lang}.wikipedia.org/w/api.php?`+new URLSearchParams({action:'query',format:'json',formatversion:2,origin:'*',...params}),{signal:AbortSignal.timeout(8000)});
    if(r.status!=429)return r.ok?(await r.json()).query:null;
    wpPause=Date.now()+5000;
  }
}
const wpText=async titles=>(await wpGet({titles:titles.join('|'),redirects:1,prop:'revisions',rvprop:'content',rvslots:'main'}))?.pages?.map(p=>({title:p.title,text:p.revisions?.[0]?.slots.main.content||''}))||[];
// Felder einer Infobox, auch wenn sie mehrzeilig sind oder am Ende stehen
const field=(box,name)=>(box.match(new RegExp('\\|[ \\t]*'+name+'[ \\t]*=([\\s\\S]*?)(?=\\n\\s*\\||\\n\\s*\\}\\}|$)','i'))||[])[1]||'';
const yearIn=x=>+(x.replace(/<!--[\s\S]*?-->|<ref[^>]*\/>|<ref[\s\S]*?<\/ref>/g,'').match(/\b(19|20)\d\d\b/)||[])[0]||null;

// deutsche Wikipedia: nur wenn der erste Satz ein Lied dieses Interpreten beschreibt
async function wpYearDe(t){
  const name=clean(t.name),title=norm(name),artist=norm(t.artists[0].name);
  const found=(await wpGet({list:'search',srsearch:name+' '+t.artists[0].name+' Lied',srlimit:8},'de'))?.search||[];
  const titles=[...new Set([name,...found.map(x=>x.title).filter(x=>norm(x).includes(title))])].slice(0,4);
  const pages=(await wpGet({titles:titles.join('|'),redirects:1,prop:'extracts|revisions',exintro:1,explaintext:1,exlimit:'max',rvprop:'content',rvslots:'main'},'de'))?.pages||[];
  const years=[];
  for(const page of pages){
    const sentences=(page.extract||'').split(/(?<=\D[.!?])\s+(?=[A-ZÄÖÜ])/),first=sentences[0];
    if(!/\b(Lied|Song|Single|Popsong|Titel|Schlager)/i.test(first)||!norm(first).includes(artist)||!norm(page.title).includes(title))continue;
    // Jahr aus Sätzen über die Veröffentlichung und aus dem Infokasten. Sätze über ein älteres Vorbild zählen nicht
    // („geht auf … aus dem Jahr 1915 zurück“), und nennt schon der erste Satz ein Jahr, gilt dieses
    const about=x=>/erschien|veröffentlich|aus dem Jahr/i.test(x)&&!/geht\b.*\bzurück|basiert|beruht|Vorlage|Original|ursprünglich/i.test(x)?yearIn(x):null;
    for(const x of about(first)?[first]:sentences){
      const y=about(x);
      if(y)years.push(y);
    }
    const box=(page.revisions?.[0]?.slots.main.content||'').split(/\{\{\s*Infobox (?=Song|Lied|Single|Musiktitel|Musikalbum)/i)[1];
    const y=box&&(yearIn(field(box,'Veröffentlichung'))||yearIn(field(box,'Erschienen'))||yearIn(field(box,'Jahr')));
    if(y)years.push(y);
  }
  return years.length?Math.min(...years):null;
}

async function wpYear(t){
  try{
    const title=norm(clean(t.name)),artist=norm(t.artists[0].name),years=[],albums=[];
    // erst passende Artikel suchen, dann deren Text laden
    const found=(await wpGet({list:'search',srsearch:clean(t.name)+' '+t.artists[0].name+' song',srlimit:8}))?.search||[];
    // den Artikel mit vollem Titel samt Klammer immer direkt mit abrufen
    const full=t.name.replace(/\s+-\s.*$/,'').replace(/\s*[([](with|feat|from)\b[^)\]]*[)\]]/ig,'');
    const titles=[...new Set([full,...found.map(x=>x.title).filter(x=>norm(x).includes(title))])].slice(0,4);
    for(const page of await wpText(titles)){
      for(const box of page.text.split(/\{\{\s*Infobox (?=song|single)/i).slice(1)){
        if(!norm(field(box,'artist')).includes(artist))continue;
        // ohne Veröffentlichungsdatum zählt die Aufnahme
        const y=yearIn(field(box,'released'))||yearIn(field(box,'recorded'))||yearIn(field(box,'published'));
        if(y)years.push(y);
        const al=box.match(/\|\s*(?:from[ _](?:the[ _])?)?album\s*=[^\n]*?\[\[([^\]|#]+)/i);
        if(al)albums.push(al[1]);
      }
    }
    // Die Single kann nach dem Album erschienen sein
    if(albums.length)for(const page of await wpText(albums.slice(0,3))){
      const box=page.text.split(/\{\{\s*Infobox album/i)[1];
      const y=box&&yearIn(field(box,'released'));
      if(y)years.push(y);
    }
    // nichts Englisches gefunden: deutsche Wikipedia
    return years.length?Math.min(...years):await wpYearDe(t);
  }catch(e){return null}
}

async function dgYear(t,alive){
  const token=localStorage.discogs;
  if(!token)return 'kein Token';
  try{
   for(const type of ['master','release']){
    let r;
    for(let i=0;i<3;i++){
      if(!await pace('dg',alive))return null;
      r=await fetch('https://api.discogs.com/database/search?'+new URLSearchParams({type,artist:t.artists[0].name,track:clean(t.name),per_page:50,token}));
      if(r.status!=429)break;
      last.dg=Date.now()+20000;
    }
    if(!r.ok)return 'Fehler '+r.status;
    const years=(await r.json()).results.map(x=>parseInt(x.year)).filter(y=>y>1900);
    if(years.length)return Math.min(...years);
   }
   return null;
  }catch(e){return 'Verbindungsfehler'}
}

async function mbYear(t,alive){
  const q=x=>'"'+x.replace(/["\\]/g,' ')+'"',title=clean(t.name);
  try{
    if(!await pace('mb',alive))return null;
    const r=await fetch('https://musicbrainz.org/ws/2/recording?fmt=json&limit=100&query='+encodeURIComponent(`recording:${q(title)} AND artist:${q(t.artists[0].name)}`));
    if(!r.ok)return 'err';
    const years=(await r.json()).recordings.filter(x=>x.score>=90&&norm(clean(x.title))==norm(title)).map(x=>parseInt(x['first-release-date'])).filter(y=>y>1900);
    return years.length?Math.min(...years):null;
  }catch(e){return 'err'}
}
