// Generate an A4, selectable-text PDF from the same content as the visible CV.
// Use the browser's print dialogue if a character needs a non-Latin font.
function makePDF() {
  const extra = '€\u0000‚ƒ„…†‡ˆ‰Š‹Œ\u0000Ž\u0000\u0000‘’“”•–—˜™š›œ\u0000žŸ';
  function hex(text) {
    return Array.from(text).map(c=>{
      const n=extra.includes(c)?128+extra.indexOf(c):c.codePointAt(0);
      if(n>255) throw Error('Use system fonts');
      return n.toString(16).padStart(2,'0');
    }).join('');
  }
  const ctx=document.createElement('canvas').getContext('2d');
  const purple='.38 .17 .54', ink='.15 .11 .21', grey='.26 .24 .31';
  const pages=[];
  let y;
  function write(text,font,size,colour,x=43) {
    pages.at(-1).stream+=`BT /F${font} ${size} Tf ${colour} rg ${x} ${y} Td <${hex(text)}> Tj ET\n`;
  }
  function start(){
    pages.push({stream:'',links:[]});
    y=801;
    write(person.name,2,21,ink);
    write(profile.title+' CV  /  '+person.location,1,10,purple,276);
    pages.at(-1).stream+='0.7 0.59 0.81 RG 43 789 m 552 789 l S\n';
    y=36;write('sweety-dabas.github.io/'+key+'/',1,9,purple);
    write(String(pages.length),2,9,ink,540);
    y=785;
  }
  function lineBlock(text,font=1,size=10.4,colour=grey,gap=3,url=null){
    ctx.font=(font===2?'bold ':'')+size+'px Arial, sans-serif';
    const rows=[];
    let line='';
    for(const word of text.split(/\s+/)){
      const next=line?line+' '+word:word;
      if(ctx.measureText(next).width>497 && line){rows.push(line);line='';}
      for(const char of (line?' ':'')+word){
        if(ctx.measureText(line+char).width>504){rows.push(line);line='';}
        line+=char;
      }
    }
    if(line)rows.push(line);
    const leading=size*(key==='academic'?1.15:1.31);
    const keep=size>=14?48:font===2?18:0;
    if(y-gap-leading*rows.length-keep<55 && y<780)start();
    y-=gap;
    for(const row of rows){
      if(y-leading<55)start();
      y-=leading;
      write(row,font,size,colour);
      if(url)pages.at(-1).links.push(`<< /Type /Annot /Subtype /Link /Rect [43 ${y-2} 230 ${y+11}] /Border [0 0 0] /A << /S /URI /URI <${hex(url)}> >> >>`);
    }
  }
  start();
  lineBlock(profile.summary);
  for(const [heading,ids] of Object.entries(profile.sections)){
    lineBlock(heading,2,14,purple,7);
    for(const id of ids){
      if(id==='question'){lineBlock(person.question,2,11,ink);continue;}
      const e=jobs[id]||items[id];
      const label=[e.title,e.organisation,e.dates].filter(Boolean).join('  ·  ');
      if(y<89)start();
      lineBlock(label,2,10.5,ink,5);
      lineBlock(e.text,1,key==='academic'?10:10.4,grey,1);
      if(e.link?.startsWith('https://'))lineBlock(e.label,1,10,purple,1,e.link);
    }
  }
  const objects=['<< /Type /Catalog /Pages 2 0 R >>',
    `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_,i)=>5+2*i+' 0 R').join(' ')}] >>`,
    ...['Helvetica','Helvetica-Bold'].map(f=>`<< /Type /Font /Subtype /Type1 /BaseFont /${f} /Encoding /WinAnsiEncoding >>`)];
  pages.forEach(({stream,links},i)=>{
    objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6+2*i} 0 R /Annots [${links.join(' ')}] >>`);
    objects.push(`<< /Length ${stream.length} >>\nstream\n${stream}endstream`);
  });
  let file='%PDF-1.4\n',xref='xref\n0 '+(objects.length+1)+'\n0000000000 65535 f \n';
  objects.forEach((o,i)=>{
    xref+=String(file.length).padStart(10,'0')+' 00000 n \n';
    file+=(i+1)+' 0 obj\n'+o+'\nendobj\n';
  });
  file+=xref+'trailer\n<< /Root 1 0 R /Size '+(objects.length+1)+' >>\nstartxref\n'+file.length+'\n%%EOF\n';
  return new Blob([file],{type:'application/pdf'});
}
document.querySelector('#download').onclick=()=>{
  try {
    const a=document.createElement('a');
    a.download=person.name+'-'+key+'.pdf';
    a.href=URL.createObjectURL(makePDF());
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  } catch { window.print(); }
};
