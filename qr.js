// QR-Code als Platte, für das Spiel mit Handys und das Koppeln (braucht die Bibliothek qrcodejs)
// derselbe Look wie auf den gedruckten Karten: runde Punkte, runde Ecken, außen Plattenrillen
function qrDisc(value,label){
  const m=new QRCode(document.createElement('div'),{text:value,correctLevel:QRCode.CorrectLevel.M})._oQRCode;
  const n=m.getModuleCount(),u=31/n,o=-15.5,eye=(y,x)=>(y<7&&x<7)||(y<7&&x>=n-7)||(y>=n-7&&x<7);
  let svg=[24,24.9,25.8,26.7,27.6].map((r,i)=>`<circle r="${r}" fill="none" stroke="#000" stroke-width="${.12+i*.07}"/>`).join('');
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m.isDark(y,x)&&!eye(y,x))svg+=`<circle cx="${o+(x+.5)*u}" cy="${o+(y+.5)*u}" r="${u*.46}"/>`;
  for(const [x,y] of [[0,0],[n-7,0],[0,n-7]]){
    const X=o+x*u,Y=o+y*u;
    svg+=`<rect x="${X+u/2}" y="${Y+u/2}" width="${6*u}" height="${6*u}" rx="${1.8*u}" fill="none" stroke="#000" stroke-width="${u}"/><rect x="${X+2*u}" y="${Y+2*u}" width="${3*u}" height="${3*u}" rx="${u}"/>`;
  }
  return `<svg viewBox="-28.5 -28.5 57 57" role="img" aria-label="${label}" fill="#000">${svg}</svg>`;
}
