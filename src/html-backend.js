// deck.js를 그대로 실행해 HTML로 바꾸는 대체 모듈 (인치 좌표 → % 좌표)
const W=13.333,H=7.5;
const pct=(v,base)=>(v/base*100).toFixed(3)+'%';
const cq=(inch)=>(inch/W*100).toFixed(3)+'cqw';
const pt=(p)=>(p/72/W*100).toFixed(3)+'cqw';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const fam=f=>f==='SEBANG Gothic'?"'SEBANG Gothic','Pretendard',sans-serif":"'Pretendard','Noto Sans KR',sans-serif";
function box(o){return `left:${pct(o.x,W)};top:${pct(o.y,H)};width:${pct(o.w,W)};height:${pct(o.h,H)};`+(o.rotate?`transform:rotate(${o.rotate}deg);`:'');}
function runs(t,base){
  if(typeof t==='string') return esc(t).replace(/\n/g,'<br>');
  return t.map(r=>{const o=r.options||{};let st='';
    if(o.highlight) st+=`background:#${o.highlight};`;
    if(o.bold) st+='font-weight:700;'; else if(o.bold===false) st+='font-weight:400;';
    if(o.fontSize) st+=`font-size:${pt(o.fontSize)};`+(o.fontSize>=19?`font-family:${fam('SEBANG Gothic')};`:'');
    if(o.color) st+=`color:#${o.color};`;
    const x=esc(r.text).replace(/\n/g,'<br>');
    return st?`<span style="${st}">${x}</span>`:x;}).join('');
}
class Slide{
  constructor(){this._slideObjects=[];this.bg='FFFFFF';}
  set background(b){this.bg=b.color;} get background(){return {color:this.bg};}
  addShape(type,o){
    let st=box(o)+`background:#${o.fill?o.fill.color:'transparent'};`;
    const m=Math.min(o.w,o.h);
    if(type==='line'&&o.w&&o.h){/*DIAG*/const L=Math.hypot(o.w,o.h),ang=Math.atan2(o.flipV?-o.h:o.h,o.w)*180/Math.PI,y0=o.flipV?o.y+o.h:o.y;
      st=`left:${pct(o.x,W)};top:${pct(y0,H)};width:${pct(L,W)};height:0;border-top:${pt(o.line.width||1)} solid #${o.line.color};transform-origin:0 0;transform:rotate(${ang.toFixed(3)}deg);background:none;`;}
    else if(type==='line'){const ds=o.line.dashType?'dashed':'solid';st=box({x:o.x,y:o.y,w:o.w||0.0001,h:o.h||0.0001})+(o.w?`border-top:1px ${ds} #${o.line.color};`:`border-left:1px ${ds} #${o.line.color};`)+'background:none;';}
    else if(type==='triangle'){st+='clip-path:polygon(50% 0,100% 100%,0 100%);';}
    else if(type==='ellipse'){st+='border-radius:50%;'; if(o.line&&o.line.width>2) st+=`border:${pt(o.line.width)} solid #${o.line.color};box-sizing:border-box;`;}
    else if(type==='roundRect'){st+=`border-radius:${cq(o.rectRadius!==undefined?o.rectRadius:m*0.1667)};`;}
    else if(type==='round2SameRect'){const r=cq(m*0.1667);st+=`border-radius:${r} ${r} 0 0;`;}
    else if(type==='homePlate'){st+=`clip-path:polygon(0 0,calc(100% - ${cq(o.h/2)}) 0,100% 50%,calc(100% - ${cq(o.h/2)}) 100%,0 100%);`;}
    else if(type==='rightArrow'){st+='clip-path:polygon(0 25%,50% 25%,50% 0,100% 50%,50% 100%,50% 75%,0 75%);';}
    else if(type==='downArrow'){st+='clip-path:polygon(25% 0,75% 0,75% 50%,100% 50%,50% 100%,0 50%,25% 50%);';}
    this._slideObjects.push(`<div class="sh" style="${st}"></div>`);
  }
  addImage(o){const d=require('fs').readFileSync(o.path).toString('base64');this._slideObjects.push(`<img class="sh" style="${box(o)}" src="data:image/${o.path.endsWith('.png')?'png':'svg+xml'};base64,${d}">`);}
  addText(t,o){
    const jc={top:'flex-start',middle:'center',bottom:'flex-end'}[o.valign||'top'];
    let st=box(o)+`font-size:${pt(o.fontSize||12)};color:#${o.color||'111111'};font-family:${fam(o.fontFace)};justify-content:${jc};text-align:${o.align||'left'};`;
    if(o.bold) st+='font-weight:700;';
    this._slideObjects.push(`<div class="tx" style="${st}"><div>${runs(t)}</div></div>`);
  }
  addTable(rows,o){
    const tot=o.colW.reduce((a,b)=>a+b,0),rh=Array.isArray(o.rowH)?o.rowH:rows.map(()=>o.rowH);
    let h=`<table class="tb" style="left:${pct(o.x,W)};top:${pct(o.y,H)};width:${pct(tot,W)};"><colgroup>${o.colW.map(w=>`<col style="width:${(w/tot*100).toFixed(2)}%">`).join('')}</colgroup>`;
    rows.forEach((r,i)=>{h+=`<tr style="height:${cq(rh[i])}">`+r.map(c=>{const p=c.options||{};
      let st=`font-size:${pt(p.fontSize||12)};text-align:${p.align||'left'};background:#${p.fill?p.fill.color:'FFFFFF'};font-family:${fam(p.fontFace)};`+(p.bold?'font-weight:700;':'');
      return `<td style="${st}">${runs(c.text)}</td>`;}).join('')+'</tr>';});
    this._slideObjects.push(h+'</table>');
  }
}
class P{
  constructor(){this.slides=[];this.ShapeType=new Proxy({},{get:(_,k)=>k});}
  addSlide(){const s=new Slide();this.slides.push(s);return s;}
  writeFile(){
    const fs=require('fs');
    const body=this.slides.map((s,i)=>`<section class="frame" id="s${i+1}"><div class="stage" style="background:#${s.bg}">\n${s._slideObjects.join('\n')}\n</div></section>`).join('\n\n');
    fs.writeFileSync('index.html',fs.readFileSync('shell.html','utf8').replace('<!--SLIDES-->',body));
    return Promise.resolve();
  }
}
module.exports=P;
