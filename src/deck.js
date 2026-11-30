const pptxgen=require('pptxgenjs');
const BG='F6F4F0',GR='91E092',LGR='CFF0CB',BE='E5E1D7',HL='D9F56B',K='111111',G='6B6B66',W='FFFFFF',LN='BDB9AE';
const F='Pretendard';
const p=new pptxgen(); p.layout='LAYOUT_WIDE'; p.title='초록반려 원물 토핑';
const SEC=[['01','내부 분석'],['02','외부 시장'],['03','상품'],['04','마케팅'],['05','기대효과']];
let PG=0;
const SUB={'1.1':'과거 실적','1.2':'구매 패턴','1.3':'중단 원인','2.1':'시장','2.2':'타깃','2.3':'SWOT','3.1':'원물 토핑','3.2':'초록베베','3.3':'상품군 예시','3.4':'가격','4.1':'펫페어 ① 이유','4.2':'펫페어 ② 운영','4.3':'온라인','4.4':'오프라인','5':'기대효과','5.1':'예상 매출과 이익','5.2':'매출 밖의 효과'};
const coMark=(s,light)=>{s.addImage({path:'art/code_logo.png',x:11.86,y:7.115,w:0.27,h:0.27*487/566}); s.addText('×',{x:12.14,y:7.08,w:0.16,h:0.3,fontFace:'Pretendard',fontSize:9,color:light?'B9C7B5':'6B6B66',align:'center',valign:'middle',margin:0,isTextBox:true}); s.addImage({path:'art/cm_mark.png',x:12.31,y:7.1,w:0.26,h:0.26});};
const FT='SEBANG Gothic';
const T=(s,t,o)=>s.addText(t,Object.assign({fontFace:(o.fontSize>=19?FT:F),color:K,margin:0,valign:'middle',isTextBox:true},o));
const hl=(t,o={})=>({text:t,options:Object.assign({highlight:HL,bold:true},o)});
const R=(s,x,y,w,h,c,sh)=>s.addShape(sh||p.ShapeType.rect,{x,y,w,h,fill:{color:c},line:{color:c}});
const RR=(s,x,y,w,h,c,r)=>s.addShape(p.ShapeType.roundRect,{x,y,w,h,rectRadius:r===undefined?Math.min(h/2,0.3):r,fill:{color:c},line:{color:c}});
const C=(s,x,y,d,c)=>s.addShape(p.ShapeType.ellipse,{x,y,w:d,h:d,fill:{color:c},line:{color:c}});
function base(cur,tag,title,lead,src){
  const s=p.addSlide(); PG++; s.background={color:BG};
  s.addShape(p.ShapeType.line,{x:0.62,y:0,w:0,h:7.5,line:{color:K,width:0.75}});
  SEC.forEach((a,i)=>{const y=0.3+i*0.42; if(i===cur) C(s,0.13,y-0.03,0.38,GR);
    T(s,a[0],{x:0.1,y,w:0.44,h:0.32,fontSize:11,align:'center'});});
  T(s,SEC[cur][1],{x:-0.38,y:6.45,w:1.4,h:0.3,fontSize:9,color:G,align:'center',rotate:270});
  T(s,SUB[tag]?[{text:tag+'   '},{text:SUB[tag],options:{color:K}}]:tag,{x:1.3,y:0.38,w:6,h:0.3,fontSize:13,bold:true,color:G});
  T(s,title,{x:1.3,y:0.68,w:11.5,h:0.72,fontSize:30});
  if(lead) T(s,lead,{x:1.3,y:1.42,w:11.5,h:0.5,fontSize:16});
  if(src) T(s,'출처: '+src,{x:1.3,y:7.08,w:10.6,h:0.3,fontSize:9.5,color:G});
  T(s,String(PG),{x:12.2,y:7.08,w:0.7,h:0.3,fontSize:11,color:G,align:'right'});
  coMark(s);
  return s;
}
const sowhat=(s,runs)=>{RR(s,1.3,6.3,11.5,0.62,W,0.31);T(s,runs,{x:1.5,y:6.3,w:11.1,h:0.62,fontSize:16,align:'center'});};
function table(s,x,y,colW,rows,fs,rh){
  const bd={type:'solid',pt:0.75,color:LN},nb={type:'none'};
  const data=rows.map((r,i)=>r.map((c,j)=>{const o=typeof c==='object'&&!Array.isArray(c)&&c.o?c.o:{};const txt=typeof c==='object'&&c.t!==undefined?c.t:c;
    return {text:txt,options:Object.assign({fontFace:(i===0?FT:F),fontSize:i===0?fs-1:fs,bold:i===0||j===0,color:K,align:j===0?'left':'center',valign:'middle',fill:{color:i===0?GR:W},border:[nb,nb,bd,nb]},o)};}));
  s.addTable(data,{x,y,w:colW.reduce((a,b)=>a+b,0),colW,rowH:rh||0.55,margin:[0,0.12,0,0.12]});
}
// 1 cover
let s=p.addSlide(); PG++; s.background={color:BG};
s.addImage({path:'art/cover_bg.png',x:0,y:0,w:13.333,h:7.5});
s.addImage({path:'art/code_logo.png',x:5.15,y:0.72,w:0.44,h:0.44*487/566}); T(s,'×',{x:5.62,y:0.72,w:0.3,h:0.38,fontSize:14,color:'B9C7B5',align:'center',valign:'middle'}); s.addImage({path:'art/cm_mark.png',x:5.95,y:0.70,w:0.42,h:0.42}); T(s,'산학협력 프로젝트',{x:6.47,y:0.72,w:2.4,h:0.38,fontSize:13,bold:true,color:W,valign:'middle'});
T(s,'먹던 사료 위에 얹는 원물 한 가지, 매장 단골의 반려견부터 시작합니다.',{x:1.5,y:1.38,w:10.33,h:0.44,fontSize:19,color:W,align:'center',fontFace:F});
T(s,'CODE 6조',{x:0.7,y:6.72,w:5,h:0.4,fontSize:13,bold:true,color:W});
T(s,'2026년 12월 4일',{x:0.7,y:6.42,w:5,h:0.3,fontSize:12,color:'DDE8D8'}); 
// 2 contents
s=p.addSlide(); PG++; s.background={color:BG};
T(s,'목차',{x:0,y:0.7,w:13.333,h:0.8,fontSize:32,align:'center'});
s.addShape(p.ShapeType.line,{x:1.2,y:4.3,w:10.9,h:0,line:{color:K,width:0.75}});
[['01','초록마을 내부 분석',['1.1','1.2','1.3']],['02','외부 시장 분석',['2.1','2.2','2.3']],['03','상품 라인업',['3.1','3.2','3.3','3.4']],['04','마케팅',['4.1','4.2','4.3','4.4']],['05','기대효과',['5.1','5.2']]].forEach((a,i)=>{const x=1.45+i*2.18;
  s.addImage({path:'art/paw_'+(i%2?'l':'g')+'.png',x:x+0.1,y:1.7,w:2.0,h:2.0}); T(s,a[0],{x:x+0.1,y:2.62,w:2.0,h:0.9,fontSize:30,bold:true,align:'center'});
  C(s,x+1.04,4.24,0.12,K);
  T(s,a[1],{x:x-0.1,y:4.6,w:2.4,h:0.45,fontSize:17,bold:true,align:'center'});
  a[2].forEach((t,j)=>{if(SUB[t]){T(s,t,{x:x+0.2,y:5.12+j*0.3,w:0.45,h:0.28,fontSize:12,bold:true,color:G}); T(s,SUB[t],{x:x+0.68,y:5.12+j*0.3,w:1.7,h:0.28,fontSize:12.5});} else T(s,t,{x:x-0.1,y:5.12+j*0.3,w:2.4,h:0.28,fontSize:12.5,align:'center'});});});
T(s,String(PG),{x:12.2,y:7.08,w:0.7,h:0.3,fontSize:11,color:G,align:'right'}); coMark(s);
// ===== 제안 (임시)
const SRCR=(x,y,w,t)=>T(s,'출처: '+t,{x,y,w,h:0.3,fontSize:7.5,color:G,valign:'top'});
{const CG='1F3122';
s=p.addSlide(); PG++; s.background={color:CG};
T(s,'제안',{x:0.9,y:0.38,w:2,h:0.3,fontSize:13,bold:true,color:'B9C7B5'});
C(s,4.22,1.95,4.9,'2E5A36'); s.addImage({path:'art/hero.png',x:3.87,y:1.55,w:5.6,h:5.6});
s.addImage({path:'art/brush.png',x:4.17,y:0.42,w:5.0,h:5.0*360/1400});
T(s,'원물 토핑',{x:0,y:0.42,w:13.333,h:1.2,fontSize:60,bold:true,align:'center',fontFace:F});
T(s,'기존에 없던,\n먹던 사료 위에\n얹는 원물 한 가지',{x:0.6,y:3.45,w:3.2,h:1.1,fontSize:15,bold:true,align:'center',color:W}); T(s,'원물 100%\n하루치 소분',{x:9.55,y:3.6,w:3.2,h:0.8,fontSize:15,bold:true,align:'center',color:W});
T(s,String(PG),{x:12.2,y:7.08,w:0.7,h:0.3,fontSize:11,color:'B9C7B5',align:'right'}); coMark(s,1);}

const seg2=(x1,y1,x2,y2,c,wd)=>{const up=y2<y1; s.addShape(p.ShapeType.line,{x:x1,y:Math.min(y1,y2),w:x2-x1,h:Math.abs(y2-y1)||0.0001,flipV:up,line:{color:c,width:wd||2}});};
// ===== 4쪽 (1.1)
s=base(0,'1.1','예전 반려 상품은 들여놓은 만큼 다 팔렸다',[{text:'초록마을이 팔았던 반려 8개 상품을 다시 들여다봤다. '},hl('갈수록 더 팔렸고'),{text:', 산 사람은 다시 샀다.'}],null);
{const cx=1.9,cw=5.0,b=5.35,k=1.55,DK='2E7D3A',X=i=>cx+0.5+i*(cw-1.0)/3;
 T(s,'그림 1. 출시 뒤 판매 유지 (출시 0~2개월 평균 = 1)',{x:1.3,y:2.02,w:6,h:0.26,fontSize:11,color:G});
 RR(s,1.3,2.32,6.0,3.5,W,0.2);
 s.addShape(p.ShapeType.line,{x:cx,y:b-k,w:cw,h:0,line:{color:LN,width:0.75,dashType:'dash'}}); T(s,'1.0',{x:cx-0.45,y:b-k-0.12,w:0.4,h:0.24,fontSize:9,color:G,align:'right'});
 s.addShape(p.ShapeType.line,{x:cx,y:b,w:cw,h:0,line:{color:K,width:0.75}});
 const A=[1.0,1.09,1.35,1.63],N=[1.0,0.40,0.25,0.16];
 for(let i=0;i<3;i++){seg2(X(i),b-N[i]*k,X(i+1),b-N[i+1]*k,'B5AFA0',2.25); seg2(X(i),b-A[i]*k,X(i+1),b-A[i+1]*k,DK,3);}
 A.forEach((v,i)=>{C(s,X(i)-0.07,b-v*k-0.07,0.14,DK); if(i) T(s,i===3?[hl(v.toFixed(2)+'배')]:v.toFixed(2)+'배',{x:X(i)-0.6,y:b-v*k-0.42,w:1.2,h:0.3,fontSize:i===3?16:12,bold:true,align:'center'});});
 N.forEach((v,i)=>{C(s,X(i)-0.055,b-v*k-0.055,0.11,'B5AFA0'); if(i) T(s,v.toFixed(2)+'배',{x:X(i)-0.6,y:b-v*k+0.06,w:1.2,h:0.24,fontSize:10.5,color:G,align:'center'});});
 ['출시 0~2개월','3개월','5개월','7개월'].forEach((t,i)=>T(s,t,{x:X(i)-0.7,y:b+0.05,w:1.4,h:0.24,fontSize:9.5,color:G,align:'center'}));
 T(s,'반려 8개 상품',{x:X(0)+0.15,y:b-1.0*k-0.5,w:1.4,h:0.26,fontSize:11,bold:true,color:DK});
 T(s,'같은 시기 신상품 (중앙값)',{x:X(2)-0.3,y:b-0.25*k-0.5,w:2.2,h:0.26,fontSize:10,color:G});
 SRCR(1.3,5.86,6.0,'내부 영수증 2024-12~2026-01, 직영 매장, 50대·60대 이상 회원 기준. 값 = 월 포함률 ÷ 출시 0~2개월 평균');
 // 오른쪽 수치
 [['100.9%','소진율','입고 5,697개, 판매 5,751개. 거래 종료 상품 53개 중 15위',1],['0개','정상 판매기 폐기','같은 시기 출시 비교군 51개 중 공동 1위'],['22.1%','같은 달 재구매율 · 닭가슴살 저키','같은 시기 신상품 90개 중 7위. 오리안심 저키 19.6% (12위)'],['1.98%','결품률','팔던 기간에는 물건이 거의 끊기지 않았다 (51개 중 19위)']].forEach((a,i)=>{const yy=2.32+i*0.9;
  RR(s,7.5,yy,5.3,0.82,i===0?LGR:W,0.18); T(s,a[3]?[hl(a[0])]:a[0],{x:7.68,y:yy,w:1.75,h:0.82,fontSize:23,bold:true});
  T(s,a[1],{x:9.4,y:yy+0.1,w:3.3,h:0.3,fontSize:12,bold:true}); T(s,a[2],{x:9.4,y:yy+0.41,w:3.3,h:0.3,fontSize:8.8,color:G});});
 SRCR(7.5,5.94,5.3,'내부 재고 기록·판매 원장 2024-12~2026-10, 직영 71곳. 회원 월 집계 2024-12~2025-05. 소진율 100% 초과는 자료 기간 전 미기록 재고 때문');}
sowhat(s,[{text:'신상품은 보통 식는데, 반려 상품은 '},hl('갈수록 더 팔렸다')]);

// ===== 5쪽 (1.2)
s=base(0,'1.2','영수증을 보면, 단골이 장 보며 담는 단일 원료 간식이었다',[{text:'반려 상품이 담긴 영수증을 뜯어 보면 '},hl('누가, 어떻게, 얼마에'),{text:' 샀는지가 보인다.'}],null);
{const paper=(x,y,w,h)=>{s.addShape(p.ShapeType.rect,{x,y,w,h,fill:{color:W},line:{color:W}}); const n=Math.round(w/0.16),tw=w/n; for(let i=0;i<n;i++) s.addShape(p.ShapeType.triangle,{x:x+i*tw,y:y+h-0.09,w:tw,h:0.1,fill:{color:BG},line:{color:BG}});};
 const dash=(x,y,w)=>s.addShape(p.ShapeType.line,{x,y,w,h:0,line:{color:K,width:0.75,dashType:'dash'}});
 const row=(x,y,w,l,v,o={})=>{T(s,l,{x,y,w:w*0.66,h:0.28,fontSize:o.fs||11,color:o.c||K,bold:!!o.b}); T(s,o.hl?[hl(v)]:v,{x:x+w*0.5,y,w:w*0.5,h:0.28,fontSize:o.vfs||o.fs||11,bold:o.vb!==false,align:'right',color:o.c||K});};
 const x=1.4,w=3.75,y=2.08,ix=x+0.28,iw=w-0.56; paper(x,y,w,4.08);
 T(s,'반려 영수증',{x:ix,y:y+0.1,w:iw,h:0.36,fontSize:17,bold:true,align:'center',fontFace:FT});
 T(s,'직영 71곳 · 정상 판매기',{x:ix,y:y+0.46,w:iw,h:0.22,fontSize:9.5,color:G,align:'center'});
 dash(ix,y+0.76,iw);
 T(s,'다른 장보기와 함께 구매',{x:ix,y:y+0.84,w:2.3,h:0.42,fontSize:12,bold:true}); T(s,[hl('72.5%')],{x:ix+1.6,y:y+0.82,w:iw-1.6,h:0.46,fontSize:23,bold:true,align:'right'});
 row(ix,y+1.3,iw,'반려 상품만 구매','27.5%',{fs:11,vfs:12.5,b:1});
 dash(ix,y+1.66,iw);
 T(s,'함께 많이 담긴 상품',{x:ix,y:y+1.72,w:iw,h:0.22,fontSize:9.5,color:G});
 row(ix,y+1.94,iw,'유제품 (평소의 1.27배)','14.9%',{fs:10.5}); row(ix,y+2.2,iw,'상온간식 (평소의 1.17배)','14.3%',{fs:10.5}); row(ix,y+2.46,iw,'유정란 · 50대와 60대 이상 1위','16.9%',{fs:10.5,c:G,vb:false});
 dash(ix,y+2.82,iw);
 row(ix,y+2.9,iw,'할인율 (반려 8개)','12.0%',{fs:11,vfs:12.5,b:1}); row(ix,y+3.17,iw,'하이비오 저키 2종','7.7~8.4%',{fs:10.5,c:G,vb:false});
 row(ix,y+3.5,iw,'매출 합계','4,710만 원',{fs:11,vfs:13,b:1});
 SRCR(1.4,6.17,3.75,'내부 영수증·판매 원장(부가세 포함), 직영 71곳, 정상 판매기');
 // 누가
 const px=5.5;
 T(s,'누가 담았나 · 영수증 1만 건당 반려 포함',{x:px,y:2.05,w:3.6,h:0.26,fontSize:11,color:G});
 [['30대',11.3,'0.55배',BE],['40대',20.4,'0.99배',LGR],['50대',33.9,'1.65배',GR,1],['60대 이상',13.2,'0.65배',BE]].forEach((a,i)=>{const yy=2.42+i*0.5;
  T(s,a[0],{x:px,y:yy,w:0.95,h:0.36,fontSize:12,bold:!!a[4]}); RR(s,px+1.0,yy+0.03,a[1]*0.038,0.3,a[3],0.07);
  T(s,a[4]?[hl(a[1]+'건')]:a[1]+'건',{x:px+1.0+a[1]*0.038+0.08,y:yy,w:0.9,h:0.36,fontSize:a[4]?15:11.5,bold:true,color:a[4]?K:G});
  T(s,a[2],{x:px+2.85,y:yy,w:0.7,h:0.36,fontSize:9.5,color:G,align:'right'});});
 T(s,[{text:'연령 확인 반려 영수증 2,711건 중 ',options:{}},{text:'40대 이상 92.1%',options:{bold:true}}],{x:px,y:4.46,w:3.6,h:0.3,fontSize:10.5});
 T(s,'회원 평균 20.5건 대비 배수. 상품 8개 모두 50대가 평균보다 높다 (1.34~1.88배)',{x:px,y:4.76,w:3.6,h:0.4,fontSize:9,color:G,valign:'top'});
 T(s,'→ 타깃은 2.3에서 다시',{x:px,y:5.2,w:3.6,h:0.26,fontSize:9.5,color:G});
 SRCR(px,5.5,3.6,'내부 영수증 2024-12 이후, 직영 71곳, 정상 판매기. 20대 이하는 50건 미만으로 제외');
 // PB 기준
 RR(s,9.4,2.1,3.4,4.0,LGR,0.22); T(s,'그래서 초록반려의 출발점 세 가지',{x:9.58,y:2.2,w:3.1,h:0.3,fontSize:11.5,bold:true});
 [['단일 원료','단일 원료 저키에서 재구매(22.1%)와 판매 유지를 확인'],['매장 장바구니','72.5%가 장을 보며 함께 담았다'],['40대 이상, 핵심 50대','50대 영수증의 반려 포함이 평균의 1.65배']].forEach((a,i)=>{const yy=2.62+i*1.08;
  RR(s,9.58,yy,3.04,0.96,W,0.16); C(s,9.7,yy+0.12,0.4,HL); T(s,String(i+1),{x:9.7,y:yy+0.12,w:0.4,h:0.4,fontSize:12.5,bold:true,align:'center',fontFace:FT});
  T(s,a[0],{x:10.2,y:yy+0.1,w:2.35,h:0.42,fontSize:13.5,bold:true}); T(s,a[1],{x:9.72,y:yy+0.54,w:2.8,h:0.38,fontSize:9,color:G,valign:'top'});});}
sowhat(s,[{text:'반려 상품은 단골이 '},hl('장 보며 정가 가까이 담는 단일 원료 간식'),{text:'이었다. 초록반려는 여기서 다시 시작한다'}]);
{
// 2.2
const IN=[1505,455,480,590,785,645,418,505,287,35,58,32,50,50,42,15,3,8,0,0,0,0,0];
const SA=[290,475,445,620,735,650,565,538,462,275,182,130,95,85,48,52,43,22,25,6,4,6,5];
const OOS=[2,2,2.5,2.5,4.5,4.5,7.5,12.5,20,32,42,50,55,61.5,67,71,75.5,78,80.5,82.5,85,86,86];
const TT2='반려는 안 팔린 것이 아니라, 입고가 끊겨 못 판 것이다';
const LD2=[{text:'시장은 커졌는데 초록마을의 반려 매출은 사라졌다. 수요가 아니라 '},hl('공급이 끊긴 것'),{text:'이다.'}];
const SR2='매장 입출고 자료 2024.12~2026.10 (직영, 매장 간 이동 포함). 재고는 입출고로 다시 만든 추정치.';
const SW2=[{text:"'반려는 안 팔린다'가 아니라 "},hl("'공급이 끊겨 못 팔았다'"),{text:'. 공급만 이어지면 다시 도전할 가치가 있다'}];
const seg=(x1,y1,x2,y2,c,wd)=>{const up=y2<y1; s.addShape(p.ShapeType.line,{x:x1,y:Math.min(y1,y2),w:x2-x1,h:Math.abs(y2-y1)||0.0001,flipV:up,line:{color:c,width:wd||2}});};
const strip=(y)=>{RR(s,1.3,y,11.5,0.46,W,0.2); T(s,[{text:'살 사람과 시장은 그대로:  ',options:{color:G}},{text:'회원 매출 중 4060 89.7%',options:{bold:true}},{text:'  ·  '},{text:'반려만 산 영수증 27.5%',options:{bold:true}},{text:'  ·  '},{text:'펫푸드 시장 3년 사이 1.5배',options:{bold:true}}],{x:1.5,y,w:11.1,h:0.46,fontSize:11,align:'center'});};

// ===== A: 덱 스타일로 다시 그림
s=base(0,'1.3',TT2,LD2,SR2);
{const cx=1.75,cw=6.9,b=5.2,k=2.75/1505,st=cw/23,X=i=>cx+st*(i+0.5),DK='2E7D3A';
 T(s,'그림. 반려 8종 월 입고 수량(막대)과 판매 수량(선), 직영',{x:1.3,y:2.02,w:7,h:0.28,fontSize:11.5,color:G});
 // 입고 끊긴 뒤 구간
 s.addShape(p.ShapeType.rect,{x:X(9)-st/2,y:2.4,w:st*14,h:b-2.4,fill:{color:W},line:{color:W}});
 T(s,'팔 물건이 없던 기간',{x:X(9)-st/2,y:2.45,w:st*14,h:0.28,fontSize:11,color:G,align:'center'});
 s.addShape(p.ShapeType.line,{x:cx,y:b,w:cw,h:0,line:{color:K,width:0.75}});
 IN.forEach((v,i)=>{if(v>0) s.addShape(p.ShapeType.rect,{x:X(i)-st*0.33,y:b-v*k,w:st*0.66,h:v*k,fill:{color:i<9?BE:GR},line:{color:i<9?BE:GR}});});
 for(let i=0;i<22;i++) seg(X(i),b-SA[i]*k,X(i+1),b-SA[i+1]*k,DK,2.25);
 SA.forEach((v,i)=>C(s,X(i)-0.045,b-v*k-0.045,0.09,DK));
 ['24.12','25.04','25.08','25.12','26.04','26.08'].forEach((t,j)=>T(s,t,{x:X(j*4)-0.4,y:b+0.04,w:0.8,h:0.24,fontSize:9.5,color:G,align:'center'}));
 // 주석
 s.addShape(p.ShapeType.line,{x:X(9)-st/2,y:2.4,w:0,h:b-2.4,line:{color:K,width:0.75,dashType:'dash'}});
 RR(s,X(9)-st/2+0.1,2.85,2.55,0.62,HL,0.16); T(s,[{text:'2025.9 입고 급감\n',options:{fontSize:10}},{text:'287개 → 35개',options:{bold:true,fontSize:15}}],{x:X(9)-st/2+0.22,y:2.85,w:2.4,h:0.62,fontSize:10});
 T(s,[{text:'2025.4 정점\n',options:{bold:true}},{text:'월 801만 원 · 68곳'}],{x:X(4)-0.2,y:b-735*k-0.72,w:1.8,h:0.5,fontSize:9.5});
 T(s,'막대 = 입고,  선 = 판매',{x:cx+0.45,y:2.45,w:2.2,h:0.24,fontSize:9.5,color:G});
 // 오른쪽: 결품
 RR(s,9.0,2.2,3.8,3.3,W,0.22);
 T(s,'재고가 0인 비율 (매장 × 상품 × 날)',{x:9.2,y:2.3,w:3.4,h:0.28,fontSize:11,color:G});
 T(s,[{text:'2% → ',options:{color:G}},hl('86%')],{x:9.2,y:2.6,w:3.4,h:0.62,fontSize:30,bold:true});
 const ox=9.3,ow=3.2,ob=5.05,ok=1.5/100,ost=ow/22;
 s.addShape(p.ShapeType.line,{x:ox,y:ob,w:ow,h:0,line:{color:LN,width:0.75}});
 for(let i=0;i<22;i++) seg(ox+ost*i,ob-OOS[i]*ok,ox+ost*(i+1),ob-OOS[i+1]*ok,DK,2.25);
 C(s,ox-0.05,ob-OOS[0]*ok-0.05,0.1,DK); C(s,ox+ow-0.05,ob-86*ok-0.05,0.1,DK);
 T(s,'2025.1~3',{x:ox-0.1,y:ob+0.04,w:1,h:0.22,fontSize:9,color:G}); T(s,'2026.10',{x:ox+ow-0.9,y:ob+0.04,w:1,h:0.22,fontSize:9,color:G,align:'right'});
 strip(5.62);}
sowhat(s,SW2);

}
{
const chip2=(x,y,w,t,c,tc)=>{RR(s,x,y,w,0.32,c,0.16);T(s,t,{x,y,w,h:0.32,fontSize:11,bold:true,align:'center',color:tc||K});};
s=base(1,'2.1','펫푸드 시장은 빠르게 크는데, 개는 더디게 늘고 나이가 든다',[{text:'3년 사이 시장은 49% 컸는데 개의 수는 9% 늘었다. '},hl('한 마리에 쓰는 돈'),{text:'이 늘고, 그 한 마리와 '},hl('함께하는 시간'),{text:'도 길어진다.'}],null);
{const L=3.72;
 T(s,'분자 · 펫푸드 시장',{x:1.4,y:2.05,w:3,h:0.24,fontSize:10.5,color:G});
 s.addShape(p.ShapeType.round2SameRect,{x:2.95,y:L-0.86,w:1.35,h:0.86,fill:{color:LGR},line:{color:LGR}}); T(s,'1.33조 원',{x:2.95,y:L-0.86,w:1.35,h:0.86,fontSize:12.5,bold:true,color:G,align:'center'}); T(s,'2020',{x:2.35,y:L-0.34,w:0.55,h:0.26,fontSize:9.5,color:G,align:'right'});
 s.addShape(p.ShapeType.round2SameRect,{x:4.45,y:L-1.28,w:1.75,h:1.28,fill:{color:GR},line:{color:GR}}); T(s,'1.98조 원',{x:4.45,y:L-1.2,w:1.75,h:0.62,fontSize:22,bold:true,align:'center'}); T(s,'2023 · 3년 사이 +49%',{x:4.45,y:L-0.56,w:1.75,h:0.34,fontSize:9.5,bold:true,align:'center'});
 s.addShape(p.ShapeType.rect,{x:1.4,y:L,w:4.9,h:0.06,fill:{color:K},line:{color:K}});
 T(s,'분모 · 반려견 수',{x:1.4,y:L+0.16,w:1.5,h:0.36,fontSize:10.5,color:G});
 s.addShape(p.ShapeType.rect,{x:2.95,y:L+0.16,w:1.35,h:0.36,fill:{color:BE},line:{color:BE}}); T(s,'512만 마리',{x:2.95,y:L+0.16,w:1.35,h:0.36,fontSize:10.5,bold:true,color:G,align:'center'});
 s.addShape(p.ShapeType.rect,{x:4.45,y:L+0.16,w:1.75,h:0.355,fill:{color:BE},line:{color:BE}}); T(s,'556만 · +9%',{x:4.45,y:L+0.16,w:1.75,h:0.355,fontSize:10.5,bold:true,color:G,align:'center'});
 T(s,'2020',{x:2.95,y:L+0.54,w:1.35,h:0.2,fontSize:8.5,color:G,align:'center'}); T(s,'2023',{x:4.45,y:L+0.54,w:1.75,h:0.2,fontSize:8.5,color:G,align:'center'});
 T(s,'2024년 546만, 첫 감소',{x:1.4,y:L+0.52,w:1.5,h:0.2,fontSize:7.8,color:G});
 T(s,'=',{x:6.3,y:L-0.42,w:0.5,h:0.7,fontSize:34,bold:true,align:'center'});
 // 한 마리에 쓰는 돈
 RR(s,6.85,2.3,2.45,2.25,HL,0.25);
 T(s,'한 마리에\n쓰는 돈 ▲',{x:6.85,y:2.4,w:2.45,h:0.9,fontSize:21,bold:true,align:'center'});
 T(s,'월 양육비',{x:6.85,y:3.32,w:2.45,h:0.22,fontSize:9.5,align:'center'});
 T(s,'14.0만 → 15.4만 원',{x:6.85,y:3.54,w:2.45,h:0.34,fontSize:14,bold:true,align:'center'});
 T(s,'2021 → 2023 · 2025년은 19.4만 원',{x:6.85,y:3.9,w:2.45,h:0.24,fontSize:9,align:'center'});
 T(s,'×',{x:9.3,y:L-0.42,w:0.5,h:0.7,fontSize:30,bold:true,align:'center'});
 // 함께하는 시간
 RR(s,9.85,2.3,2.95,2.25,GR,0.25);
 T(s,'함께하는\n시간 ▲',{x:9.85,y:2.36,w:2.95,h:0.8,fontSize:20,bold:true,align:'center'});
 T(s,'평균 기대수명 약 13세 (1~2년 늘어남)',{x:9.85,y:3.16,w:2.95,h:0.26,fontSize:10.5,bold:true,align:'center'});
 T(s,'노령견으로 7~8년 이상 · 9세 이상 26.8%',{x:9.85,y:3.41,w:2.95,h:0.22,fontSize:8.8,align:'center'});
 s.addShape(p.ShapeType.line,{x:10.2,y:3.7,w:2.25,h:0,line:{color:K,width:0.75}});
 T(s,'나이 들면 먹는 것을 바꾼다',{x:9.85,y:3.74,w:2.95,h:0.24,fontSize:9.5,bold:true,align:'center',color:W});
 T(s,[{text:'84.7%',options:{bold:true,fontSize:13}},{text:'  노령견 가구가 식단으로 대응'}],{x:9.85,y:3.97,w:2.95,h:0.26,fontSize:8.8,align:'center',color:W});
 T(s,'그중 1위는 사료 교체 50.4%',{x:9.85,y:4.22,w:2.95,h:0.2,fontSize:8.3,align:'center',color:W});
 SRCR(1.4,4.6,11.4,'시장 규모: 유로모니터 (데일리벳 2021-05 · 2024-06 보도). 반려견 수: KB경영연구소 보고서 2025 (2020년은 2024년 값에서 증가분 34만을 뺀 계산값). 월 양육비: 같은 보고서 2023 · 2025. 기대수명: 국립축산과학원 인터뷰, 머니투데이 2024-06-23. 9세 이상: 농식품부 2024. 식단 대응: 데일리벳 보도');
 // lock-in 비교
 T(s,'그래서 한 번 잡은 고객이 오래 남는다 (LOCK-IN)',{x:1.3,y:4.92,w:6,h:0.24,fontSize:10.5,color:G});
 RR(s,1.3,5.2,5.65,0.9,W,0.18); chip2(1.44,5.3,1.25,'초록베베',BE);
 T(s,'이유식 시기가 지나면 고객이 졸업한다',{x:2.8,y:5.28,w:4.0,h:0.34,fontSize:11.5,bold:true}); T(s,'매번 새로운 젊은 육아 고객을 찾아와야 한다',{x:1.46,y:5.68,w:5.3,h:0.3,fontSize:10,color:G});
 for(let i=0;i<5;i++){RR(s,5.05+i*0.36,5.72,0.3,0.2,i===0?K:BG,0.05);}
 s.addShape(p.ShapeType.rightArrow,{x:7.0,y:5.5,w:0.3,h:0.3,fill:{color:GR},line:{color:GR}});
 RR(s,7.35,5.2,5.45,0.9,LGR,0.18); chip2(7.49,5.3,1.25,'초록반려',HL);
 T(s,'같은 보호자가 여러 해 동안 다시 산다',{x:8.85,y:5.28,w:3.9,h:0.34,fontSize:11.5,bold:true}); T(s,'노령견으로 사는 7~8년이 구매 기간',{x:7.51,y:5.68,w:3.4,h:0.3,fontSize:10});
 for(let i=0;i<5;i++){RR(s,10.9+i*0.36,5.72,0.3,0.2,'2E7D3A',0.05);}}
sowhat(s,[{text:'마리 수는 정체 · 한 마리에 쓰는 돈은 증가 · 펫푸드의 '},hl('LOCK-IN EFFECT')]);

// ===== 8쪽 타깃
s=base(1,'2.2','노령견을 키우는 한 가족 안에 세 타깃층이 있다',[{text:'이미 매장에서 만나는 '},hl('4050'),{text:'은 오프라인으로, '},hl('2030'),{text:'은 온라인과 펫페어로 공략한다.'}],null);
{const pw=4.0,ph=pw*604/866,px=6.95-pw/2,py=5.5-ph,k=pw/866;
 s.addImage({path:'art/family_tint_flip.png',x:px,y:py,w:pw,h:ph});
 // 영역 꼬리표
 RR(s,9.45,2.08,3.35,0.34,K,0.17); T(s,'온라인 · 펫페어 공략 대상',{x:9.45,y:2.08,w:3.35,h:0.34,fontSize:11,bold:true,align:'center',color:W});
 RR(s,1.3,2.08,3.55,0.34,K,0.17); T(s,'오프라인(매장) 공략 대상',{x:1.3,y:2.08,w:3.55,h:0.34,fontSize:11,bold:true,align:'center',color:W});
 const card=(x,y,w,h,c,tag,name,quote,rows,src)=>{RR(s,x,y,w,h,c,0.2); C(s,x+0.14,y+0.12,0.4,W); T(s,tag,{x:x+0.14,y:y+0.12,w:0.4,h:0.4,fontSize:13,bold:true,align:'center',fontFace:FT});
  T(s,name,{x:x+0.64,y:y+0.1,w:w-0.75,h:0.44,fontSize:13.5,bold:true});
  RR(s,x+0.14,y+0.6,w-0.28,0.3,W,0.15); T(s,'“'+quote+'”',{x:x+0.24,y:y+0.6,w:w-0.48,h:0.3,fontSize:9.3,bold:true,align:'center'});
  rows.forEach((r,i)=>{T(s,r[0],{x:x+0.16,y:y+0.96+i*0.28,w:0.95,h:0.26,fontSize:12,bold:true}); T(s,r[1],{x:x+1.1,y:y+0.96+i*0.28,w:w-1.22,h:0.26,fontSize:8.8});});
  T(s,'출처: '+src,{x:x+0.16,y:y+h-0.22,w:w-0.3,h:0.18,fontSize:7,color:G});};
 card(9.45,2.52,3.35,2.72,BE,'C','2030 1인 반려인','SNS나 펫페어에서만 보던 제품을 내 반려견에게',[['6.1%','매장 반려 영수증 중 30대'],['55.1%','펫페어 참관객 중 20·30대'],['34.0%','행사를 알게 된 경로 1위 SNS'],['30.9%','2위 포털 검색'],['77.7%','참관객의 반려동물이 강아지']],'내부 영수증 (직영 71곳) · 2026 케이펫페어 서울 결과보고서');
 card(1.3,2.52,3.55,1.74,HL,'A','매장 단골 50대 보호자','내 아이에게 초록베베(유기농)를 먹이던 그 마음으로',[['1.65배','50대 영수증의 반려 포함 (1만 건당 33.9건)'],['45.3%','연령 확인 반려 영수증 중 50대']],'내부 영수증 2024-12 이후, 직영 71곳');
 card(1.3,4.36,3.55,1.74,GR,'B','3040 가족형 보호자','노견을 위한 맞춤형 선택',[['23.5%','반려 영수증 중 40대 (1만 건당 20.4건)'],['52.2%','신규 회원 중 30대. 회원 매출은 8.7%']],'내부 영수증 (직영 71곳) · 회원 가입 · 매출 집계');
 // 연결선
 const ln=(x1,y1,x2)=>{s.addShape(p.ShapeType.line,{x:Math.min(x1,x2),y:y1,w:Math.abs(x2-x1),h:0,line:{color:K,width:0.75,dashType:'dash'}}); C(s,x1-0.05,y1-0.05,0.1,K);};
 ln(px+696*k,py+60*k,9.35); ln(px+98*k,py+215*k,4.95); ln(px+303*k,py+470*k,4.95);
 T(s,'40대 이상이 연령 확인 반려 영수증의 92.1%',{x:px-0.4,y:5.58,w:pw+0.8,h:0.26,fontSize:10,bold:true,align:'center'});
 T(s,'출처: 내부 영수증 2,711건, 직영 71곳. 사진은 설명용',{x:px-0.4,y:5.84,w:pw+0.8,h:0.2,fontSize:7,color:G,align:'center'});}
sowhat(s,[{text:'핵심은 '},hl('매장 단골 50대'),{text:', 3040은 같은 매장에서, 2030은 '},hl('SNS · 펫페어'),{text:'에서 만난다'}]);

// ===== 9쪽 SWOT
s=base(1,'2.3','단골이라는 강점과 자라는 원물 토핑 시장이 만난다',[{text:' '}],null);
{const W2=5.68,x1=1.3,x2=7.12,y1=1.8,h1=2.1,y2=4.0,h2=2.1,FA='A39F94';
 const quad=(x,y,hh,tag,c,lines,off,kw,src)=>{off=off||0; RR(s,x,y,W2,hh,W,0.22); RR(s,x+0.18+off,y+0.15,1.15,0.34,c,0.17); T(s,tag,{x:x+0.18+off,y:y+0.15,w:1.15,h:0.34,fontSize:11.5,bold:true,align:'center'});
  T(s,kw,{x:x+1.45+off,y:y+0.15,w:W2-1.6-off,h:0.34,fontSize:9.5,color:FA});
  lines.forEach((l,i)=>T(s,(l.startsWith('  ')?'':'· ')+l,{x:x+0.22+off,y:y+0.58+i*0.265,w:W2-0.4-off,h:0.26,fontSize:10.3}));
  T(s,'출처: '+src,{x:x+0.22+off,y:y+hh-0.3,w:W2-0.4-off,h:0.22,fontSize:7.5,color:G});};
 {RR(s,x1,y1,W2,h1,W,0.22); RR(s,x1+0.18,y1+0.15,1.15,0.34,GR,0.17); T(s,'S 강점',{x:x1+0.18,y:y1+0.15,w:1.15,h:0.34,fontSize:11.5,bold:true,align:'center'});
  T(s,'#단골  #정가  #재구매  #재고',{x:x1+1.45,y:y1+0.15,w:W2-1.6,h:0.34,fontSize:9.5,color:FA});
  [['725','72.5%','장 보며 함께 담는다','다른 상품과 함께 구매한 비율'],['120','12.0%','정가 가까이 팔렸다','반려 8개 평균 할인율'],['221','22.1%','산 사람이 다시 샀다','닭가슴살 저키 같은 달 재구매'],['100','100.9%','들여놓은 만큼 팔렸다','소진율 · 폐기 0개']].forEach((a,i)=>{const cx=x1+0.8+i*1.22,d=0.76,ty=y1+0.58;
   s.addImage({path:'art/ring_'+a[0]+'.png',x:cx-d/2,y:ty,w:d,h:d}); T(s,a[1],{x:cx-d/2,y:ty,w:d,h:d,fontSize:a[1].length>5?8.4:9.6,bold:true,align:'center'});
   T(s,a[2],{x:cx-0.61,y:ty+d+0.04,w:1.22,h:0.2,fontSize:8.4,bold:true,align:'center'}); T(s,a[3],{x:cx-0.61,y:ty+d+0.23,w:1.22,h:0.17,fontSize:6.8,color:G,align:'center'});});
  T(s,'출처: 내부 영수증 · 판매 원장 · 입출고 기록 (직영 71곳, 2024-12~2026-10)',{x:x1+0.22,y:y1+h1-0.3,w:4.8,h:0.22,fontSize:7.5,color:G});}
 quad(x2,y1,h1,'W 약점',BE,['반려 브랜드로서의 인지도가 없다','과거 점포들의 발주 중단 이력이 있다'],0.85,'#인지도  #발주 중단','매장 입출고 자료 · 내부 판매 원장');
 RR(s,x1,y2,W2,h2,LGR,0.22); RR(s,x1+0.18,y2+0.15,1.15,0.34,GR,0.17); T(s,'O 기회',{x:x1+0.18,y:y2+0.15,w:1.15,h:0.34,fontSize:11.5,bold:true,align:'center'});
 T(s,'#토핑 성장  #빈 가격대  #노령견',{x:x1+1.45,y:y2+0.15,w:3.2,h:0.34,fontSize:9.5,color:'7E9A7C'});
 const b=y2+h2-0.56;
 T(s,'① 하루 비용의 빈 칸',{x:x1+0.2,y:y2+0.52,w:2.2,h:0.22,fontSize:10,bold:true});
 [['216원',216,W,'저가 사료'],['약 1,200원',1202,GR,'사료+토핑',1],['1,720원',1720,W,'처방식'],['2,600원',2600,W,'화식 전량']].forEach((a,i)=>{const x=x1+0.25+i*0.56,hh=a[1]*0.00019;
  s.addShape(p.ShapeType.round2SameRect,{x,y:b-hh,w:0.44,h:hh,fill:{color:a[2]},line:{color:a[2]}});
  T(s,a[3],{x:x-0.1,y:b+0.01,w:0.64,h:0.18,fontSize:7,align:'center'});
  T(s,a[4]?[hl(a[0])]:a[0],{x:x-0.3,y:b-hh-0.2,w:1.04,h:0.19,fontSize:a[4]?8.5:7.5,bold:!!a[4],color:a[4]?K:G,align:'center'});});
 T(s,'② 원물 토핑 시장이 자라고 있다',{x:x1+2.6,y:y2+0.52,w:3,h:0.22,fontSize:10,bold:true});
 [['198억 → 521억 원','하림펫푸드 매출 (2020 → 2024)'],['19.1% → 26.0%','반려견 가구 간식비 비중 (2023 → 2025)'],['0곳','강아지 행사의 토핑 대표 부스'],['주 14.70달러','해외 Ollie의 토퍼 플랜']].forEach((r,i)=>{const yy=y2+0.76+i*0.22;
  T(s,r[0],{x:x1+2.6,y:yy,w:1.15,h:0.21,fontSize:8.6,bold:true}); T(s,r[1],{x:x1+3.72,y:yy,w:1.95,h:0.21,fontSize:7});});
 T(s,'출처: 공식몰 조회(5kg 노령 소형견 가정) · 스마트투데이, 뉴스스페이스 2025-06 · KB 2025 · 펫페어 4곳 참가 부스 561개 조사',{x:x1+0.22,y:y2+h2-0.3,w:5.3,h:0.22,fontSize:7.5,color:G});
 quad(x2,y2,h2,'T 위협',BE,['시니어 사료: 풀무원 아미오 · 대상 닥터뉴토 · 굽네','화식: 듀먼 · 치즈썬 / 사료·간식 전반: 하림펫푸드',"2028.9 반려동물 사료 표시 기준 시행: 토핑은 '반려동물기타사료'로 표시,","  원료명을 내세우면 함량 공개, '유기'는 인증, '사람이 먹을 수 있는'은 요건 충족"],0.85,'#다른 자리의 경쟁사  #표시 기준','경쟁 제품 판매 페이지 조사 (2026-11-29) · 농식품부 「사료 등의 기준 및 규격」 개정 (2025-09-03 공포)');
 C(s,6.4-0.03,3.17,1.56,BG); C(s,6.47,3.27,1.36,HL);
 T(s,'원물\n토핑',{x:6.47,y:3.27,w:1.36,h:1.36,fontSize:19,bold:true,align:'center'});}
sowhat(s,[{text:'단골의 장바구니로 '},hl('자라는 토핑 시장'),{text:'에 들어가고, 낮은 인지도와 대기업 경쟁은 '},hl('인증 원물과 매장'),{text:'으로 넘는다'}]);
}
// 11 (5.1)
{
s=base(2,'3.1','사료를 바꾸지 않고, 원물 한 가지를 더한다',[{text:'원물 100%를 하루치씩 소분해, 먹던 사료 위에 매일 얹어 주는 보조 먹거리. '},{text:'우리 팀이 정의한 상품 유형이다.',options:{color:G}}],'농식품부 「사료 등의 기준 및 규격」 개정 (2025-09-03 공포, 2028-09 시행) · 국립축산과학원 영양표준 (2024) · 데일리벳 2025-09-04. 직영 영수증 2025.1~4 반려 8종 판매 수량. ○△✗ 판정은 팀 분석. 가운데는 AI 개념 이미지');
{// 왼쪽: 세 근거로 거른 표
 const lx=1.3,lw=3.85,RED='D62828',mx=lx+1.72;
 T(s,'어떻게 골랐나 · 세 근거로 거른다',{x:lx,y:2.03,w:lw,h:0.24,fontSize:11,color:G});
 [['근거 1','규제','새 기준을 입증하지 않아도 되는가'],['근거 2','실적','초록마을 매장에서 실제로 더 팔린 쪽인가'],['근거 3','습관','먹던 사료를 그대로 두고 살 수 있는가']].forEach((g,i)=>{const y=2.33+i*0.23;
  RR(s,lx,y,0.62,0.2,K,0.1); T(s,g[0],{x:lx,y,w:0.62,h:0.2,fontSize:8,bold:true,color:W,align:'center'});
  T(s,g[1],{x:lx+0.68,y,w:0.4,h:0.2,fontSize:8.5,bold:true}); T(s,g[2],{x:lx+1.08,y,w:lw-1.08,h:0.2,fontSize:8.5});});
 const hy=3.07; ['근거 1','근거 2','근거 3'].forEach((t,i)=>T(s,t,{x:mx+i*0.52,y:hy,w:0.5,h:0.2,fontSize:7.8,bold:true,color:G,align:'center'}));
 s.addShape(p.ShapeType.line,{x:lx,y:hy+0.22,w:lw,h:0,line:{color:K,width:0.75}});
 [['사료','주식 · 건식',['✗','–','–'],"'완전사료'는 영양표준 38종을 입증해야 한다 (2028.9 시행)"],
  ['트릿','가공 간식',['○','✗','–'],'같은 매대 · 같은 기간에 원물 육포의 1/3 수준만 팔렸다'],
  ['화식','사료를 대체',['△','―','✗'],'먹던 사료를 끊고 식단을 통째로 바꿔야 한다 · 매장 판매 기록은 없음'],
  ['원물 토핑','사료 위에 얹기',['○','○','○'],"'기타사료' 표시 · 원물 육포가 트릿의 2.6~4.4배 · 사료는 그대로",1]].forEach((r,k)=>{const y=hy+0.3+k*0.67,top=r[4];
  if(top) RR(s,lx-0.08,y-0.03,lw+0.16,0.66,HL,0.12);
  T(s,r[0],{x:lx,y,w:1.05,h:0.3,fontSize:top?13:12,bold:true,color:top?K:G});
  T(s,r[1],{x:lx+1.02,y:y+0.02,w:0.72,h:0.28,fontSize:7.5,color:top?K:G});
  r[2].forEach((m,i)=>T(s,m,{x:mx+i*0.52,y,w:0.5,h:0.3,fontSize:m==='✗'?14:12,bold:true,align:'center',color:m==='✗'?RED:(m==='–'?LN:K)}));
  if(!top){RR(s,lx+lw-0.58,y+0.05,0.58,0.2,RED,0.1); T(s,'부적합',{x:lx+lw-0.58,y:y+0.05,w:0.58,h:0.2,fontSize:7.8,bold:true,color:W,align:'center'});}
  else T(s,'적합',{x:lx+lw-0.58,y:y+0.05,w:0.58,h:0.2,fontSize:8.5,bold:true,align:'center'});
  T(s,r[3],{x:lx,y:y+0.31,w:lw,h:0.24,fontSize:8.3,bold:!!top,color:K});
  if(!top) s.addShape(p.ShapeType.line,{x:lx,y:y+0.61,w:lw,h:0,line:{color:LN,width:0.75}});});
 s.addShape(p.ShapeType.rightArrow,{x:5.28,y:3.9,w:0.34,h:0.34,fill:{color:GR},line:{color:GR}});
 // 가운데 이미지 (크게, 정중앙)
 const ih=4.0,iw=ih*683/1035,ix=7.05-iw/2,iy=2.12,PX=f=>ix+iw*f,PY=f=>iy+ih*f;
 s.addImage({path:'art/bowl_photo.png',x:ix,y:iy,w:iw,h:ih});
 // 오른쪽: 세 조건
 const tx=9.15;
 T(s,'원물 토핑의 세 조건',{x:tx,y:2.12,w:3.6,h:0.26,fontSize:11,color:G});
 const cond=(y,px,py,n,title,d1,d2,ev)=>{
  s.addShape(p.ShapeType.line,{x:px,y:y+0.2,w:tx-0.12-px,h:0,line:{color:K,width:0.75}});
  if(Math.abs(py-(y+0.2))>0.02) s.addShape(p.ShapeType.line,{x:px,y:Math.min(py,y+0.2),w:0,h:Math.abs(py-(y+0.2)),line:{color:K,width:0.75}});
  C(s,px-0.06,py-0.06,0.12,K);
  RR(s,tx,y+0.02,0.92,0.36,HL,0.18); T(s,'조건 '+n,{x:tx,y:y+0.02,w:0.92,h:0.36,fontSize:11.5,bold:true,align:'center'});
  T(s,title,{x:tx+1.02,y:y-0.02,w:2.6,h:0.44,fontSize:16,bold:true});
  T(s,d1,{x:tx,y:y+0.46,w:3.65,h:0.25,fontSize:10.5}); T(s,d2,{x:tx,y:y+0.71,w:3.65,h:0.25,fontSize:10.5});
  T(s,'근거: '+ev,{x:tx,y:y+0.97,w:3.65,h:0.22,fontSize:9,color:G});};
 cond(2.5,PX(0.33),PY(0.33),1,'원물 100%','보존료 · 착색료 · 양념 없이 원물만 담는다','1호 원물은 무항생제 닭가슴살·닭안심','반려 장바구니의 신호는 닭가슴살·닭안심 2.14배');
 cond(3.75,PX(0.60),PY(0.47),2,'하루치 소분','15g 큐브 한 알이 하루치, 7알이 한 주','급속 냉동. 꺼내서 사료 위에 얹기만 한다',"블로그 제목 명사 1위 '급여' 73회");
 cond(5.0,PX(0.90),PY(0.80),3,'인증 원물','유기농 · 무항생제 국가 인증을 받은 원물만 쓴다','사람이 먹는 초록베베와 같은 원물',"2028.9부터 '유기' 표시는 인증이 있어야 쓸 수 있다");}
sowhat(s,[{text:'규제에 걸리지 않고, 매장에서 이미 팔린 원물로, 먹던 사료 위에. '},hl('가장 좋은 선택은 원물 토핑'),{text:'이다'}]);
}
// ===== 3.2
s=base(2,'3.2','초록반려는 초록베베의 연장선이다',[{text:'초록베베가 쌓아 온 '},hl('원물 기준과 신뢰'),{text:'를 반려견으로 잇는다. 초록베베는 이미 무항생제·유기농 원물을 큐브로 소분해 냉동으로 판다.'}],'초록마을 온라인몰 초록베베 상품 페이지 (2026-11-29 조회). 이미지는 AI로 만든 컨셉 시안, 가격은 안');
{const k=2.5/774, B=4.52; // 인치/픽셀, 바닥선
 const put=(n,w,h,cx)=>{const ww=w*k,hh=h*k; s.addImage({path:'art/g_'+n+'.png',x:cx-ww/2,y:B-hh-(2.5-hh)/2,w:ww,h:hh});};
 const cap=(cx,t1,t2)=>{T(s,t1,{x:cx-1.5,y:B+0.04,w:3.0,h:0.28,fontSize:12,bold:true,align:'center'}); T(s,t2,{x:cx-1.6,y:B+0.31,w:3.2,h:0.22,fontSize:9.5,color:G,align:'center'});};
 const arr=(x)=>s.addShape(p.ShapeType.rightArrow,{x,y:B-1.42,w:0.36,h:0.36,fill:{color:GR},line:{color:GR}});
 put('trays',575,488,2.55); cap(2.55,'지금: 초록베베','닭안심 다짐육 · 유기농 다진단호박');
 arr(4.02);
 put('cubes',320,205,5.25); cap(5.25,'원물 큐브','큐브 소분 · 냉동 유통기한 365일');
 arr(6.3);
 put('portion',210,639,7.85); cap(7.85,'하루치 소분','닭안심 15g + 단호박 15g, 7일분');
 arr(9.2);
 put('box',375,774,11.1); cap(11.1,'초록반려 하루 키트','30g(15+15) × 7일 · 9,900원(안)');
 RR(s,1.3,2.08,1.7,0.3,HL,0.15); T(s,'예시: 닭안심 + 단호박',{x:1.3,y:2.08,w:1.7,h:0.3,fontSize:9.5,bold:true,align:'center'});
 // 아래 3칸
 [['초록베베에서 잇는 것',BE,'무항생제·유기농 원물 기준, 큐브로 소분한 형태, 아이에게 먹이던 브랜드에 대한 신뢰'],['반려견용으로 바꾸는 것',HL,'하루치 크기(닭안심 30g → 15g), 포장, 앞면 표시, 급여 카드']].forEach((a,i)=>{const x=1.3+i*5.82;
  RR(s,x,5.18,5.68,0.92,W,0.18); RR(s,x+0.14,5.28,1.9,0.3,a[1],0.15); T(s,a[0],{x:x+0.14,y:5.28,w:1.9,h:0.3,fontSize:10,bold:true,align:'center'});
  T(s,a[2],{x:x+0.16,y:5.64,w:5.4,h:0.4,fontSize:10.5,valign:'top'});});}
sowhat(s,[{text:'초록베베의 원물 기준과 신뢰는 그대로, '},hl('크기와 안내만 반려견용'),{text:'으로 바꾼다'}]);

{
s=base(2,'3.3','고기 · 채소 · 믹스 · 상온 간식 등 다섯 가지 상품군',[{text:'초록베베가 이미 파는 무항생제·유기농 원물을 반려견용으로 다시 묶는다. '},hl('가격은 같은 계산식'),{text:'으로 정했다.'}],null);
{const DG='2E7D3A',RED='D62828';const D=[[320,358],[325,359],[328,362],[294,391],[264,375]];
 const tag=(x,y,num,cat,stage,c)=>{C(s,x,y,0.36,c||DG); T(s,num,{x,y,w:0.36,h:0.36,fontSize:13,bold:true,color:W,align:'center'}); T(s,[{text:cat,options:{bold:true}},{text:'  '+stage,options:{color:G,fontSize:10.5}}],{x:x+0.44,y,w:2.2,h:0.36,fontSize:13});};
 const x=1.3,y=2.08,w=5.9,h=4.02; RR(s,x,y,w,h,W,0.2);
 tag(x+0.16,y+0.14,'1','고기','1단계 주력');
 const ih=1.95,iw=ih*D[0][0]/D[0][1],lc=x+1.3; s.addImage({path:'art/pk1.png',x:lc-iw/2,y:y+0.6,w:iw,h:ih});
 T(s,'무항생제 닭안심\n주간 토핑 팩',{x:x+0.1,y:y+2.6,w:2.4,h:0.52,fontSize:13,bold:true,align:'center'});
 T(s,'15g × 7일 (105g) · 냉동',{x:x+0.1,y:y+3.12,w:2.4,h:0.2,fontSize:8.5,color:G,align:'center'});
 T(s,[hl('6,900원')],{x:x+0.1,y:y+3.34,w:2.4,h:0.36,fontSize:19,bold:true,align:'center'});
 T(s,'하루 약 990원 · 4,900원도 시험',{x:x+0.1,y:y+3.7,w:2.4,h:0.2,fontSize:8.3,color:G,align:'center'});
 s.addShape(p.ShapeType.line,{x:x+2.62,y:y+0.6,w:0,h:h-0.8,line:{color:LN,width:0.75}});
 const bx=x+2.8,bw=w-3.0,k=bw/6900;
 T(s,'6,900원은 어떻게 나왔나',{x:bx,y:y+0.56,w:bw,h:0.28,fontSize:12,bold:true});
 const step=(yy,nn,t1,t2)=>{C(s,bx,yy+0.02,0.24,K); T(s,nn,{x:bx,y:yy+0.02,w:0.24,h:0.24,fontSize:8.5,bold:true,color:W,align:'center'}); T(s,t1,{x:bx+0.32,y:yy,w:bw-0.32,h:0.28,fontSize:10,bold:true}); T(s,t2,{x:bx+0.32,y:yy+0.27,w:bw-0.32,h:0.22,fontSize:8.5,color:G});};
 step(y+0.95,'1','초록베베 판매가에서 출발','닭안심 다짐육 180g 10,500원 → 105g이면 6,125원');
 step(y+1.56,'2','초록마을이 살 수 있는 값을 구한다','6,900원 ÷ 1.1(부가세) × 0.65(유통마진 35%)');
 const by=y+2.12; [[4077,GR,'매입 상한 4,077원',1],[2196,LGR,'유통마진 35%'],[627,BE,'세']].reduce((px,a)=>{const ww=a[0]*k; s.addShape(p.ShapeType.rect,{x:px,y:by,w:ww-0.03,h:0.32,fill:{color:a[1]},line:{color:a[1]}}); T(s,a[2],{x:px,y:by,w:ww-0.03,h:0.32,fontSize:a[3]?9.5:8,bold:!!a[3],align:'center'}); return px+ww;},bx);
 step(y+2.56,'3','만드는 값이 그 안에 들어오는지 본다','원물 105g 276~317원 + 익힘 · 소분 + 제조마진');
 const oy=y+3.12; s.addShape(p.ShapeType.rect,{x:bx,y:oy,w:4152*k,h:0.26,fill:{color:K},line:{color:K}});
 T(s,'추정 매입가 3,977~4,152원',{x:bx+0.08,y:oy,w:4152*k-0.1,h:0.26,fontSize:8.8,bold:true,color:W});
 s.addShape(p.ShapeType.line,{x:bx+4077*k-0.015,y:by-0.04,w:0,h:oy+0.3-by+0.04,line:{color:RED,width:1,dashType:'dash'}});
 T(s,[{text:'연평균 원물가 기준 '},{text:'마진 35% 충족',options:{bold:true}},{text:' (최고가일 땐 75원 초과)'}],{x:bx,y:oy+0.36,w:bw,h:0.24,fontSize:8.3});
 // 2x2
 const gx=7.35,gw=2.65,gh=1.93,gg=0.15;
 [['2','채소','1단계 보조','유기농 단호박 토핑 팩','4,900원','15g × 7일 · 냉동','매입 상한 2,895원 · 추정 2,280~2,490원',1],
  ['3','믹스','1단계 확장','닭안심 + 단호박 하루 키트','9,900원','30g × 7일 · 냉동','매입 상한 5,850원 · 추정 5,420~5,710원',2],
  ['3','믹스','2단계','초록 보양 죽 토핑','가격 미정','80g 한 끼 · 완조리','원가 확인 뒤 같은 식으로 정한다',3,G],
  ['4','기타','1단계 매대용','유기농 현미 칭찬 퍼프','2,900원','40g · 상온','매입 상한 1,714원 · 추정 1,450~1,580원',4]].forEach((a,i)=>{const cx=gx+(i%2)*(gw+gg),cy=y+Math.floor(i/2)*(gh+gg+0.01);
  RR(s,cx,cy,gw,gh,W,0.18); tag(cx+0.12,cy+0.1,a[0],a[1],a[2],a[8]);
  const h2=0.84,w2=h2*D[a[7]][0]/D[a[7]][1]; s.addImage({path:'art/pk'+(a[7]+1)+'.png',x:cx+gw/2-w2/2,y:cy+0.5,w:w2,h:h2});
  T(s,a[3],{x:cx+0.08,y:cy+1.36,w:gw-0.16,h:0.22,fontSize:10,bold:true,align:'center'});
  T(s,[{text:a[4],options:{bold:true,fontSize:11.5,color:a[8]?G:K}},{text:'   '+a[5],options:{color:G}}],{x:cx+0.08,y:cy+1.56,w:gw-0.16,h:0.2,fontSize:8,align:'center'});
  T(s,a[6],{x:cx+0.08,y:cy+1.74,w:gw-0.16,h:0.16,fontSize:7.2,color:G,align:'center'});});
 SRCR(1.3,7.05,10.6,'초록베베 판매가 환산 · 축산물품질평가원, aT 최근 1년 원물 가격 · DART 2025 펫푸드 ODM 사업보고서. 이미지는 AI 컨셉 시안, 가격은 안');}
sowhat(s,[{text:'다섯 가지를 한꺼번에 내지 않는다. 닭안심으로 시작해 '},hl('판매 데이터를 보며 단계별로'),{text:' 넓힌다'}]);
}
{
const DG='2E7D3A',RED='D62828';
const paper=(x,y,w,h)=>{s.addShape(p.ShapeType.rect,{x,y,w,h,fill:{color:W},line:{color:W}});
  const n=Math.round(w/0.16),tw=w/n; for(let i=0;i<n;i++) s.addShape(p.ShapeType.triangle,{x:x+i*tw,y:y+h-0.09,w:tw,h:0.1,fill:{color:BG},line:{color:BG}});};
const dash=(x,y,w)=>s.addShape(p.ShapeType.line,{x,y,w,h:0,line:{color:K,width:0.75,dashType:'dash'}});
const ph=(x,y,w,h,t)=>{RR(s,x,y,w,h,LN,0.14); RR(s,x+0.02,y+0.02,w-0.04,h-0.04,'ECE9E2',0.13); T(s,t,{x,y,w,h,fontSize:9.5,color:'A39F94',align:'center'});};
s=base(2,'3.4','가격이 아니라 원물의 기준에서 경쟁력을 찾는다',[{text:'가격만 보면 중간이다. 여기에 초록마을의 기준인 '},hl('유기농 · 무항생제 인증 원물'),{text:'을 더하면 자리가 달라진다.'}],null);
{// 왼쪽: 가격 막대 (작게)
 RR(s,1.3,2.08,3.55,4.02,W,0.2);
 T(s,'15g(하루치) 가격',{x:1.46,y:2.16,w:3.2,h:0.28,fontSize:11,bold:true}); T(s,'냉동 · 습식 상품만 비교',{x:1.46,y:2.42,w:3.2,h:0.2,fontSize:8,color:G});
 const L=[['듀먼 화식',468],['치즈썬 미트밤',569],['② 단호박 팩',700,1],['③ 하루 키트',707,1],['펫생각 비프 화식',830],['① 닭안심 팩',986,1],['아더마스 플래닛 화식',1167],['아더마스 미트베지볼',1375]];
 const k=1.25/1375;
 L.forEach((a,i)=>{const yy=2.72+i*0.36,us=a[2];
  T(s,a[0],{x:1.46,y:yy,w:1.42,h:0.28,fontSize:us?9:8.2,bold:!!us,color:us?K:G});
  s.addShape(p.ShapeType.rect,{x:2.9,y:yy+0.05,w:a[1]*k,h:0.18,fill:{color:us?GR:BE},line:{color:us?GR:BE}});
  T(s,a[1].toLocaleString()+'원',{x:2.9+a[1]*k+0.05,y:yy,w:0.62,h:0.28,fontSize:us?9:8,bold:true,color:us?K:G});});
 T(s,'가격만 보면 가운데. 화식보다 130~520원 높다',{x:1.46,y:5.62,w:3.3,h:0.22,fontSize:8.5});
 // 오른쪽: 2축 맵
 RR(s,5.0,2.08,7.8,4.02,W,0.2);
 T(s,'가격 × 원물 기준',{x:5.18,y:2.16,w:4,h:0.28,fontSize:12,bold:true}); T(s,'세로축: 원료에 붙은 인증과 표기 · 가로축: 15g당 가격',{x:8.6,y:2.12,w:4.05,h:0.24,fontSize:8.5,color:G,align:'right'});
 const bx0=5.16,bw=7.48,px0=7.75,pw=4.75,X=v=>px0+(v-380)*pw/1080,ay=5.44;
 const B=[[2.5,1.22,LGR,'유기농 · 무항생제\n국가 인증 원물','인증 기관이 심사한 원료.\n초록마을이 지켜 온 기준',DG],[3.76,0.9,BE,"'휴먼그레이드'\n자체 표기",'회사가 스스로 붙인 문구.\n따로 심사받지 않는다',K],[4.7,0.7,'EFEDE7','인증 · 등급\n표기 없음','원료 등급에 대한\n설명이 없다',G]];
 B.forEach(b=>{RR(s,bx0,b[0],bw,b[1]-0.05,b[2],0.12); T(s,b[3],{x:bx0+0.1,y:b[0]+b[1]/2-0.4,w:2.0,h:0.4,fontSize:9.3,bold:true,color:b[5],align:'right'}); T(s,b[4],{x:bx0+0.1,y:b[0]+b[1]/2+0.02,w:2.0,h:0.26,fontSize:7.3,color:G,align:'right'});});
 s.addImage({path:'art/mark_organic.png',x:5.28,y:2.56,w:0.52,h:0.52}); s.addImage({path:'art/mark_nonanti.png',x:5.28,y:3.11,w:0.52,h:0.52});
 const Y=[3.08,4.29,5.08];
 const axx=7.38; s.addShape(p.ShapeType.line,{x:axx,y:2.44,w:0,h:ay-2.44,line:{color:K,width:1.25}}); s.addShape(p.ShapeType.line,{x:axx,y:ay,w:12.56-axx,h:0,line:{color:K,width:1.25}});
 s.addShape(p.ShapeType.triangle,{x:axx-0.07,y:2.34,w:0.14,h:0.12,fill:{color:K},line:{color:K}});
 B.forEach(b=>s.addShape(p.ShapeType.line,{x:axx-0.07,y:b[0]+b[1]/2,w:0.07,h:0,line:{color:K,width:1}}));
 T(s,'원물 기준 높음',{x:axx+0.1,y:2.3,w:1.4,h:0.18,fontSize:7.5,color:G});
 [400,600,800,1000,1200,1400].forEach(v=>{s.addShape(p.ShapeType.line,{x:X(v),y:ay,w:0,h:0.06,line:{color:K,width:0.75}}); T(s,v.toLocaleString()+'원',{x:X(v)-0.4,y:ay+0.07,w:0.8,h:0.17,fontSize:7.5,color:G,align:'center'});});
 T(s,'15g당 가격 →',{x:11.4,y:ay+0.22,w:1.2,h:0.16,fontSize:7.5,color:G,align:'right'});
 const ball=(cx,cy,d,us)=>{s.addImage({path:'art/'+(us?'ball_g':'ball_k')+'.png',x:cx-d/2,y:cy-d/2,w:d,h:d});};
 const pt=(v,y,name,price,o={})=>{const d=o.us?0.4:0.28; ball(X(v),y,d,o.us);
  if(o.side){const lx=o.side==='L'?X(v)-d/2-0.06-2.2:X(v)+d/2+0.08; T(s,[{text:name,options:{bold:true}},{text:'  '+price}],{x:lx,y:y-0.12,w:2.2,h:0.24,fontSize:o.us?9.5:8,color:o.us?K:G,align:o.side==='L'?'right':'left'}); return;}
  const ly=o.below?y+d/2+0.03:y-d/2-0.37;
  T(s,name,{x:X(v)-1.1,y:ly,w:2.2,h:0.19,fontSize:o.us?9.5:8,bold:true,color:o.us?K:G,align:'center'}); T(s,price,{x:X(v)-1.1,y:ly+0.17,w:2.2,h:0.17,fontSize:o.us?9:7.5,color:o.us?K:G,align:'center',bold:!!o.us});};
 pt(700,Y[0]+0.02,'② 단호박 팩','700원',{us:1}); pt(986,Y[0]+0.02,'① 닭안심 팩','986원',{us:1});
 pt(707,Y[0]+0.42,'③ 하루 키트','707원',{us:1,side:'L'}); pt(800,Y[0]+0.42,'찬들마루 단호박 큐브','800원 · 사람용',{side:'R'});
 pt(468,Y[1],'듀먼 화식','468원'); pt(569,Y[1]+0.02,'','',{}); T(s,[{text:'치즈썬 미트밤',options:{bold:true}},{text:'  569원'}],{x:X(569)-0.9,y:Y[1]+0.17,w:1.8,h:0.2,fontSize:8,color:G,align:'center'});
 pt(830,Y[1],'펫생각 비프 화식','830원',{side:'R'});
 pt(1167,Y[2],'아더마스 플래닛 화식','1,167원',{side:'L'}); pt(1375,Y[2],'','',{}); T(s,[{text:'아더마스 미트베지볼',options:{bold:true}},{text:'  1,375원'}],{x:X(1375)-1.75,y:Y[2]-0.36,w:2.0,h:0.2,fontSize:8,color:G,align:'right'});
 T(s,'출처: 각 상품 판매 페이지 표기 (컬리 · 오아시스 2026-11-30 조회, 듀먼은 브랜드 보도자료) · 가격은 각 판매처 2026-11-29 조회. 초록반려 가격은 안',{x:5.18,y:5.86,w:7.5,h:0.2,fontSize:7.5,color:G});}
sowhat(s,[{text:'값은 비슷해도, '},hl('유기농 · 무항생제 인증 원물'),{text:'이라는 기준에서는 초록반려가 압도한다'}]);

// ===== 4.1 펫페어 ①
s=base(3,'4.1','왜 펫페어인가: 2030이 모이고, 우리 자리는 비어 있다',[{text:'세 축(펫페어 · 온라인 · 매장) 중 맨 앞이다. '},hl('새로 끌어올 2030'),{text:'을 현장에서 직접 만나는 자리다.'}],null);
{const num=(x,y,n)=>{C(s,x,y,0.4,DG); T(s,String(n),{x,y,w:0.4,h:0.4,fontSize:14,bold:true,color:W,align:'center'});};
 const dl=(x1,x2,y)=>{s.addShape(p.ShapeType.line,{x:Math.min(x1,x2),y,w:Math.abs(x2-x1),h:0,line:{color:K,width:1,dashType:'dash'}}); C(s,x2-0.07,y-0.07,0.14,K);};
 const IW=4.3,IH=IW*1122/1388,IX=4.55,IY=2.08+(4.02-IH)/2; s.addImage({path:'art/booth.png',x:IX,y:IY,w:IW,h:IH}); const PX=f=>IX+IW*f,PY=f=>IY+IH*f;
 // 1
 RR(s,1.3,2.08,3.1,4.02,W,0.22); num(1.46,2.22,1); T(s,'2030을 현장에서\n만날 기회',{x:1.96,y:2.15,w:2.35,h:0.56,fontSize:14.5,bold:true});
 const b=4.5; [['매장 반려 영수증',6.1,BE,'30대'],['펫페어 참관객',55.1,GR,'20 · 30대',1]].forEach((a,i)=>{const x=1.75+i*1.3,hh=a[1]*0.026;
  s.addShape(p.ShapeType.round2SameRect,{x,y:b-hh,w:0.9,h:hh,fill:{color:a[2]},line:{color:a[2]}});
  T(s,a[4]?[hl(a[1]+'%')]:a[1]+'%',{x:x-0.3,y:b-hh-0.4,w:1.5,h:0.36,fontSize:a[4]?20:14,bold:true,align:'center',fontFace:F});
  T(s,a[0],{x:x-0.3,y:b+0.05,w:1.5,h:0.22,fontSize:9.5,bold:true,align:'center'}); T(s,a[3],{x:x-0.3,y:b+0.26,w:1.5,h:0.2,fontSize:8.8,color:G,align:'center'});});
 T(s,[{text:'77.7%',options:{bold:true}},{text:'  참관객의 반려동물이 강아지'}],{x:1.46,y:5.08,w:2.85,h:0.26,fontSize:10.5}); T(s,[{text:'34.0%',options:{bold:true}},{text:'  행사를 안 경로 1위가 SNS'}],{x:1.46,y:5.36,w:2.85,h:0.26,fontSize:10.5});
 SRCR(1.46,5.7,2.85,'내부 영수증 2,711건 (직영 71곳) · 2026 케이펫페어 서울 결과보고서 (참관객 16,734명)');
 dl(4.4,PX(0.19),PY(0.43));
 // 2
 const rx=9.0,rw=3.8;
 RR(s,rx,2.08,rw,1.85,LGR,0.22); num(rx+0.14,2.2,2); T(s,'부스에는 우리 자리가\n비어 있다',{x:rx+0.64,y:2.13,w:rw-0.8,h:0.56,fontSize:14.5,bold:true});
 s.addImage({path:'art/pie_booth.png',x:rx+0.18,y:2.78,w:0.84,h:0.84});
 T(s,[hl('0곳'),{text:'  토핑이 대표인 강아지 부스',options:{fontSize:10,bold:false}}],{x:rx+1.18,y:2.72,w:rw-1.3,h:0.32,fontSize:16,bold:true});
 [['져키 17.3%','2E7D3A'],['동결건조 11.1%',GR],['껌 · 덴탈 11.1%','6B6B66'],['화식 7.4%',HL],['그 외 식품 53.1%',W]].forEach((a,i)=>{const x=rx+1.18+(i%2)*1.28,y=3.07+Math.floor(i/2)*0.19;
  s.addShape(p.ShapeType.rect,{x,y:y+0.045,w:0.11,h:0.11,fill:{color:a[1]},line:{color:a[1]}}); T(s,a[0],{x:x+0.16,y,w:1.12,h:0.2,fontSize:8.8});});
 T(s,'출처: 펫페어 4곳 561개 부스 대표 품목 조사 (2026-11). 강아지 중심 행사의 식품 부스 기준',{x:rx+0.18,y:3.66,w:rw-0.36,h:0.24,fontSize:7,color:G,valign:'top'});
 dl(rx,PX(0.80),PY(0.20));
 // 3
 RR(s,rx,4.03,rw,2.07,W,0.22); num(rx+0.14,4.15,3); T(s,'업계의 무게도\n현장으로 옮겨 간다',{x:rx+0.64,y:4.08,w:rw-0.8,h:0.56,fontSize:14.5,bold:true});
 [['우리와 (ANF · 이즈칸)','2026 케이펫페어 대전 · 부산에서 체험 부스와 무료 샘플링'],['대상펫라이프 닥터뉴토','2026 마이펫페어 일산 · 메가주 일산 시즌2 참가'],['오에스피 (유기농 펫푸드 ODM)','빅모델 광고를 줄이고 펫페어 참가 · 샘플링을 늘린다']].forEach((a,i)=>{const y=4.72+i*0.37;
  C(s,rx+0.2,y+0.07,0.08,DG); T(s,a[0],{x:rx+0.36,y,w:rw-0.5,h:0.2,fontSize:10,bold:true}); T(s,a[1],{x:rx+0.36,y:y+0.19,w:rw-0.5,h:0.17,fontSize:8.5,color:G});});
 T(s,'출처: 각 사 보도자료 (2026-02 · 04 · 08 · 11) · ㈜오에스피 2025 사업보고서 (DART). 가운데는 AI 개념 이미지',{x:rx+0.18,y:5.83,w:rw-0.36,h:0.24,fontSize:7,color:G,valign:'top'});
 dl(rx,PX(0.83),PY(0.84));}
sowhat(s,[{text:'매장에서 기다려서는 못 만난다. 2030이 모이는 '},hl('펫페어로 먼저 나간다')]);

// ===== 4.2 펫페어 ②
s=base(3,'4.2','어떻게 운영하나: 확인하며 한 단계씩 넓힌다',[{text:'처음부터 큰 부스를 내지 않는다. '},hl('조건을 넘을 때마다 한 단계씩'),{text:' 넓히고, 현장에서 바로 매장으로 잇는다.'}],null);
{T(s,'세 단계의 누적 손익 (만 원)',{x:1.3,y:2.02,w:6,h:0.24,fontSize:10.5,color:G});
 const z=4.46,k=0.003,cw=2.2,gp=0.72;
 [['A-1 로컬','직영 매장들에 4주 파일럿,\n이후 12주까지 연장','30만 원','60명',[11.8,94.8,144.0],'1단계',GR,1,'2027년 1~4월',''],
  ['A-2 협찬','펫페어 웰컴키트 협찬\n체험팩 500개','106.3만 원','75명',[-79.2,-15.5,21.4],'2단계',LGR,0,'2027년 1월 15~17일','마이펫페어 일산 Part 1 · 킨텍스'],
  ['B 단독 부스','메가주 일산 조립부스 1개\n(부스비 300 + 운영 50)','350만 원','180명',[-250,-100,-4.3],'3단계',BE,0,'2027년 11월 (예상)','메가주 일산 · 2026년은 11.20~22']].forEach((a,i)=>{const x=1.3+i*(cw+gp),w=cw,on=a[7];
  RR(s,x,2.3,w,3.74,W,0.2); RR(s,x+0.12,2.42,1.15,0.3,a[6],0.15); T(s,a[0],{x:x+0.12,y:2.42,w:1.15,h:0.3,fontSize:10.5,bold:true,align:'center'});
  T(s,a[5],{x:x+1.3,y:2.42,w:w-1.42,h:0.3,fontSize:9,color:G,align:'right'});
  T(s,a[8],{x:x+0.14,y:2.76,w:w-0.24,h:0.26,fontSize:11.5,bold:true,color:DG}); T(s,a[9],{x:x+0.14,y:3.01,w:w-0.2,h:0.2,fontSize:8.6,color:G}); T(s,a[1],a[9]?{x:x+0.14,y:3.24,w:w-0.2,h:0.4,fontSize:9.6,valign:'top'}:{x:x+0.14,y:3.04,w:w-0.24,h:0.44,fontSize:10.5,bold:true,valign:'top'});
  s.addShape(p.ShapeType.line,{x:x+0.16,y:z,w:w-0.32,h:0,line:{color:K,width:0.75}});
  a[4].forEach((v,j)=>{const bx=x+0.3+j*0.6,hh=Math.max(Math.abs(v)*k,0.02),neg=v<0;
   s.addShape(p.ShapeType.rect,{x:bx,y:neg?z:z-hh,w:0.42,h:hh,fill:{color:neg?BE:(on?GR:LGR)},line:{color:neg?BE:(on?GR:LGR)}});
   const lab=(i===2&&j===0)?'−250대':(i===2&&j===2)?'−4.3 (본전)':(v>0?'+':'−')+Math.abs(v);
   T(s,(on&&j===2)?[hl(lab)]:lab,{x:bx-0.24,y:neg?(hh>0.3?z+hh-0.24:z+hh+0.02):z-hh-0.24,w:0.9,h:0.22,fontSize:(on&&j===2)?12:9.8,bold:true,color:neg?G:K,align:'center'});});
  ['1회차','6개월','12개월'].forEach((t,j)=>T(s,t,{x:x+0.3+j*0.6-0.14,y:5.27,w:0.7,h:0.2,fontSize:8.8,color:G,align:'center'}));
  s.addShape(p.ShapeType.line,{x:x+0.14,y:5.48,w:w-0.28,h:0,line:{color:LN,width:0.75}});
  T(s,[{text:'투입 ',options:{color:G}},{text:a[2],options:{bold:true}}].concat(i===0?[{text:'  시식 데이 1회 기준',options:{color:G,fontSize:7.5}}]:[]),{x:x+0.04,y:5.52,w:w-0.08,h:0.24,fontSize:10.5,align:'center'}); T(s,[{text:'전환 단골 ',options:{color:G}},{text:a[3],options:{bold:true}}],{x:x+0.04,y:5.75,w:w-0.08,h:0.24,fontSize:10.5,align:'center'});
  if(i<2){const gx=x+w+0.03,gw=gp-0.06; s.addShape(p.ShapeType.rightArrow,{x:gx+gw/2-0.16,y:3.5,w:0.32,h:0.32,fill:{color:K},line:{color:K}});
   T(s,i?'4주 뒤\n1차 확인\n12주 뒤\n최종 판정\n월 11만 원\n통과 시':'로컬과\n같은 시기에\n함께 진행',{x:gx-0.08,y:3.88,w:gw+0.16,h:i?1.2:0.9,fontSize:9.2,bold:true,color:RED,align:'center',valign:'top'});}});
 T(s,'출처: 손익 · 전환 단골: 팀 시뮬레이션 추정 (전환율 15% 가정). 단독 부스는 메가주 부스비에 맞춰 차액 100만 원을 빼고 다시 계산 · 메가주 부스비: 케이펫페어 2026 출품료 안내 (조립부스 300만 원, VAT 별도) · 판정 기준 11만 원: 2025-04 정점의 매장당 월 11.8만 원 · 일정: 마이펫페어 2027 일정, 메가주는 2026년 기준 예상',{x:1.3,y:6.05,w:7.9,h:0.24,fontSize:6.8,color:G,valign:'top'});
 // 오른쪽: 설문지 + 교환권
 const sx=9.55,sw=3.25; paper(sx,2.08,sw,2.36);
 T(s,'현장 설문',{x:sx+0.18,y:2.16,w:1.6,h:0.3,fontSize:12.5,bold:true}); T(s,'10문항 · 1분',{x:sx+0.18,y:2.44,w:1.6,h:0.2,fontSize:8,color:G});
 s.addImage({path:'art/qr_mock.png',x:sx+sw-0.78,y:2.12,w:0.6,h:0.6});
 dash(sx+0.18,2.76,sw-0.36);
 ['반려견: 종 · 나이 · 체중 · 알러지','지금 먹이는 사료와 토핑, 월 지출','좋아하는 단백질, 주간 팩 적정가','가까운 초록마을 매장'].forEach((t,i)=>{const yy=2.86+i*0.34; s.addShape(p.ShapeType.rect,{x:sx+0.2,y:yy+0.05,w:0.16,h:0.16,fill:{color:K},line:{color:K}}); s.addShape(p.ShapeType.rect,{x:sx+0.215,y:yy+0.065,w:0.13,h:0.13,fill:{color:W},line:{color:W}}); T(s,t,{x:sx+0.46,y:yy,w:sw-0.6,h:0.26,fontSize:10.2});});
 s.addShape(p.ShapeType.downArrow,{x:sx+sw/2-0.15,y:4.5,w:0.3,h:0.26,fill:{color:K},line:{color:K}});
 {const CG='1F3122',ty=4.8,th=1.0,px=sx+1.05; RR(s,sx,ty,sw,th,CG,0.1);
  // 티켓 모양: 절취선 위아래 홈, 양 끝 반원 홈, 절취 점선
  C(s,px-0.11,ty-0.11,0.22,BG); C(s,px-0.11,ty+th-0.11,0.22,BG); C(s,sx-0.13,ty+th/2-0.13,0.26,BG); C(s,sx+sw-0.13,ty+th/2-0.13,0.26,BG);
  s.addShape(p.ShapeType.line,{x:px,y:ty+0.14,w:0,h:th-0.28,line:{color:W,width:1,dashType:'dash'}});
  s.addImage({path:'art/cm_mark.png',x:sx+0.2,y:ty+0.16,w:0.68,h:0.68});
  const lh=0.3,lw2=lh*3.4439; s.addImage({path:'art/banryeo_white.png',x:px+0.18,y:ty+0.14,w:lw2,h:lh});
  T(s,'매장 교환권',{x:px+0.18+lw2+0.1,y:ty+0.14,w:1.2,h:0.3,fontSize:11.5,bold:true,color:W});
  T(s,'가까운 초록마을 매장에서 체험팩으로 교환',{x:px+0.18,y:ty+0.5,w:sw-1.2,h:0.2,fontSize:8,color:W});
  T(s,'NO. 0001  ·  1인 1매',{x:px+0.18,y:ty+0.72,w:sw-1.4,h:0.18,fontSize:7.3,color:'B9C7B5'});}
 T(s,[{text:'→ '},hl('첫 방문으로 잇는다')],{x:sx,y:5.84,w:sw,h:0.26,fontSize:11.5,bold:true,align:'center'});}
sowhat(s,[{text:'근거 없이 넓혀 적자를 키우지 않는다. 단계마다 확인하며 넓히는 데는 '},hl('반응이 바로 보이는 펫페어가 제격'),{text:'이다'}]);


// ===== 4.3+ 펫플루언서 시딩 (누구에게 · 얼마나 · 기대효과)
s=base(3,[{text:'4.3   '},{text:'온라인 · 펫플루언서 시딩',options:{color:K}}],'펫플루언서 25명에게 키트를 보내 2030 보호자를 만난다',[{text:'약 125~150만 원으로 '},hl('조회 1.6만~3.2만 회'),{text:'와 '},hl('1년 매출 41만~202만 원'),{text:'을 기대한다.'}],null);
{const pill=(x,y,w,t)=>{RR(s,x,y,w,0.3,HL,0.15);T(s,t,{x,y,w,h:0.3,fontSize:10.5,bold:true,align:'center'});};
 const src=(x,y,w,h,txt)=>T(s,txt,{x,y,w,h,fontSize:6.4,color:G,valign:'top'});
 const hr=(x,y,w)=>s.addShape(p.ShapeType.line,{x,y,w,h:0,line:{color:LN,width:0.75}});
 // A. 무엇: 시딩이 흘러가는 길
 const ax=1.3,aw=2.55; RR(s,ax,2.08,aw,4.02,W,0.22); pill(ax+0.16,2.22,0.62,'무엇');
 T(s,'시딩이란',{x:ax+0.86,y:2.2,w:aw-0.96,h:0.34,fontSize:13.5,bold:true});
 T(s,[{text:'반려동물 계정에 제품을 보내고 '},hl('실제로 먹이는 장면'),{text:'을 담은 후기를 받는다. 나노는 원고료 없이 제품만 보낸다.'}],{x:ax+0.16,y:2.6,w:aw-0.3,h:0.66,fontSize:9,valign:'top'});
 [['art/cm_mark.png','초록마을','계정 선별 후 발송'],['art/g_box.png','냉동 체험 키트','하루 키트 + 닭안심 팩'],['art/ig_logo.png','펫플루언서 25명','2주 안에 릴스 + 스토리'],['art/paw_g.png','2030 보호자','할인코드로 첫 구매']].forEach((a,i)=>{const y=3.32+i*0.6;
  RR(s,ax+0.16,y,aw-0.32,0.46,BG,0.12);
  if(a[0]==='art/g_box.png') s.addImage({path:a[0],x:ax+0.33,y:y+0.03,w:0.4*375/774,h:0.4}); else s.addImage({path:a[0],x:ax+0.26,y:y+0.06,w:0.34,h:0.34});
  T(s,a[1],{x:ax+0.7,y:y+0.04,w:aw-0.92,h:0.21,fontSize:9.6,bold:true}); T(s,a[2],{x:ax+0.7,y:y+0.24,w:aw-0.92,h:0.19,fontSize:7.8,color:G});
  if(i<3) s.addShape(p.ShapeType.downArrow,{x:ax+aw/2-0.07,y:y+0.475,w:0.14,h:0.11,fill:{color:K},line:{color:K}});});
 T(s,[{text:'표기  ',options:{bold:true}},{text:"첫머리에 '상품 협찬', 원고료를 받으면 '광고'"}],{x:ax+0.16,y:5.74,w:aw-0.3,h:0.32,fontSize:7.4,valign:'top'});
 // B. 누구에게 · 얼마나
 const bx=3.97,bw=3.4; RR(s,bx,2.08,bw,4.02,W,0.22); pill(bx+0.16,2.22,1.32,'누구에게 · 얼마나');
 T(s,'25개 계정',{x:bx+1.58,y:2.2,w:bw-1.68,h:0.34,fontSize:13.5,bold:true});
 [['나노 20명','팔로워 3천~1만',20,GR,'제품만 · 1인 2만 원','40만 원'],['마이크로 5명','팔로워 1만~2만',5,DG,'제품 + 원고료 15~20만 원','85~110만 원']].forEach((a,i)=>{const y=2.66+i*0.84;
  if(i===0) hr(bx+0.16,y-0.05,bw-0.32);
  T(s,a[0],{x:bx+0.16,y,w:1.3,h:0.24,fontSize:10.5,bold:true}); T(s,a[1],{x:bx+1.42,y:y+0.01,w:1.8,h:0.22,fontSize:7.8,color:G});
  for(let k=0;k<a[2];k++){ if(i===0) C(s,bx+0.18+k*0.152,y+0.31,0.12,a[3]); else C(s,bx+0.18+k*0.27,y+0.28,0.22,a[3]); }
  T(s,a[4],{x:bx+0.16,y:y+0.53,w:2.0,h:0.22,fontSize:8.3});
  T(s,[hl(a[5])],{x:bx+bw-1.34,y:y+0.51,w:1.18,h:0.26,fontSize:10.5,bold:true,align:'right'});
  hr(bx+0.16,y+0.79,bw-0.32);});
 {const y=4.38,x0=bx+0.86,k=1.29/150; T(s,'총 투입',{x:bx+0.16,y,w:0.7,h:0.24,fontSize:9.5,bold:true});
  [[40,GR],[85,DG],[25,BE]].reduce((x,a)=>{s.addShape(p.ShapeType.rect,{x,y:y+0.03,w:a[0]*k,h:0.19,fill:{color:a[1]},line:{color:a[1]}});return x+a[0]*k;},x0);
  T(s,'125~150만 원',{x:x0+150*k+0.06,y,w:1.15,h:0.24,fontSize:10,bold:true});
  T(s,'초록 나노 · 진초록 마이크로 · 베이지 원고료 상한',{x:x0,y:y+0.24,w:2.5,h:0.17,fontSize:6.6,color:G});}
 T(s,'고르는 기준',{x:bx+0.16,y:4.88,w:2,h:0.2,fontSize:8.6,bold:true,color:G});
 ['노령 · 소형견 보호자','밥상 · 토핑 콘텐츠','참여율 3% 이상','최근 경쟁사 협업 없음'].forEach((t,i)=>{const x=bx+0.16+(i%2)*1.56,y=5.1+Math.floor(i/2)*0.31;
  RR(s,x,y,1.5,0.26,BG,0.13); T(s,t,{x,y,w:1.5,h:0.26,fontSize:7.9,bold:true,align:'center'});});
 src(bx+0.16,5.74,bw-0.32,0.34,'출처: 원고료는 4.3 단가표 · 키트 2만 원 = 매입 추정 1만 원(3.3) + 냉동 배송 1만 원(가정) · 후보 예: @dallucas_table');
 // C. 기대효과
 const cx=7.49,cw=5.31; RR(s,cx,2.08,cw,4.02,LGR,0.22); pill(cx+0.16,2.22,0.9,'기대효과');
 T(s,'단계마다 공개 통계를 곱했다',{x:cx+1.16,y:2.2,w:cw-1.3,h:0.34,fontSize:13.5,bold:true});
 [['기대 조회수 (릴스)','1.6만~3.2만 회','보수 ~ 기대 · 팔로워 합 19.5만'],['기대 매출 (1년)','41만~202만 원','이익 13만~64만 원 (÷1.1 × 35%)']].forEach((a,i)=>{const w=2.45,x=cx+0.16+i*(w+0.09),y=2.62;
  RR(s,x,y,w,0.86,W,0.14); T(s,a[0],{x:x+0.14,y:y+0.06,w:w-0.2,h:0.2,fontSize:8.5,bold:true,color:G});
  T(s,[hl(a[1])],{x:x+0.14,y:y+0.27,w:w-0.2,h:0.34,fontSize:20,bold:true,fontFace:F});
  T(s,a[2],{x:x+0.14,y:y+0.63,w:w-0.2,h:0.18,fontSize:7.3,color:G});});
 {const y0=3.6,L=cx+0.16,BX=cx+0.8,BW=1.2,VX=cx+2.08,RX=cx+3.3,RW=cw-3.44,lg=v=>Math.log10(v),mx=lg(195000);
  T(s,'막대 = 기대값 (로그 눈금)',{x:BX-0.1,y:y0,w:BW+0.2,h:0.18,fontSize:6.4,color:G,align:'center'});
  T(s,'보수',{x:VX,y:y0,w:0.52,h:0.18,fontSize:7.6,bold:true,color:G,align:'right'}); T(s,'기대',{x:VX+0.56,y:y0,w:0.56,h:0.18,fontSize:7.6,bold:true,color:DG,align:'right'});
  T(s,'곱한 비율 · 출처',{x:RX,y:y0,w:RW,h:0.18,fontSize:7.6,bold:true,color:G});
  [['팔로워','19.5만','19.5만',195000,'20명 × 6천 + 5명 × 1.5만','계정 평균 (팀 가정)'],
   ['조회','1.6만','3.2만',31500,'× 도달률 7.1~9.8%','Socialinsider 2026 상반기 · 기대 ×2'],
   ['클릭','290회','750회',750,'× 클릭률 1.85~2.37%','펫 업종 광고 · WordStream, Triple Whale'],
   ['첫 구매','5명','23명',23,'× 구매전환 1.63~3.05%','Triple Whale 펫 업종 · 국내 펫몰 사례'],
   ['단골','1명','5명',5,'× 재구매 22.1%','초록마을 영수증 (1.1)']].forEach((r,i)=>{const y=y0+0.22+i*0.33,w=Math.max(0.16,BW*lg(r[3])/mx);
   if(i) hr(L,y-0.03,cw-0.32);
   T(s,r[0],{x:L,y,w:0.62,h:0.28,fontSize:9,bold:true});
   s.addShape(p.ShapeType.rect,{x:BX+(BW-w)/2,y:y+0.04,w,h:0.2,fill:{color:i<2?GR:DG},line:{color:i<2?GR:DG}});
   T(s,r[1],{x:VX,y,w:0.52,h:0.28,fontSize:9.4,bold:true,color:G,align:'right'});
   T(s,i===1?[hl(r[2])]:r[2],{x:VX+0.56,y,w:0.56,h:0.28,fontSize:10,bold:true,color:DG,align:'right'});
   T(s,r[4],{x:RX,y:y,w:RW,h:0.15,fontSize:7.2,bold:true}); T(s,r[5],{x:RX,y:y+0.145,w:RW,h:0.14,fontSize:6.1,color:G});});}
 T(s,[{text:'1년 이익 13만~64만 원 < 투입 125~150만 원',options:{bold:true}},{text:' · 회수에는 단골 11~14명이 필요하다'}],{x:cx+0.16,y:5.5,w:cw-0.32,h:0.18,fontSize:7.8});
 T(s,[hl('후기를 파트너십 광고로 다시 쓰면'),{text:' 일반 광고보다 CPA 19% 낮고 클릭률 13% 높다 (Meta)'}],{x:cx+0.16,y:5.69,w:cw-0.32,h:0.18,fontSize:7.8});
 src(cx+0.16,5.88,cw-0.32,0.2,'클릭률 · 구매전환율은 오가닉 공개치가 없어 펫 업종 메타 광고값을 썼다. 매장 구매 · 입소문은 빼고 계산했다.');}

// ===== 4.3+ 메타 광고 · 계정 운영 · 릴스 자동화 (가로 2단: 광고 퍼널 + 자동화 공정)
s=base(3,[{text:'4.3   '},{text:'온라인 · 메타 광고와 계정 운영',options:{color:K}}],'메타 광고로 매장 쿠폰을 뿌리고, 계정은 자동화로 돌린다',[{text:'2주 42만 원으로 '},hl('매장 쿠폰 90~110건'),{text:'을 받고, 계정은 '},hl('주 2.5시간 · 월 3만 원 이하'),{text:'로 운영한다.'}],'Triple Whale · WordStream(펫 업종 메타 광고 2025~26) · PaceAds(한국 CPM) · Meta 게시 API · ManyChat 요금 · 운영 시간은 팀 추정 · 1달러 1,325원');
{const RED='D62828';
 const pill=(x,y,w,t)=>{RR(s,x,y,w,0.3,HL,0.15);T(s,t,{x,y,w,h:0.3,fontSize:10.5,bold:true,align:'center'});};
 const hr=(x,y,w,c)=>s.addShape(p.ShapeType.line,{x,y,w,h:0,line:{color:c||LN,width:0.75}});
 const L=1.48,FW=8.22,RX=9.88,RW=2.74;
 // ── 1단: 메타 광고 퍼널 + 2주 일정
 RR(s,1.3,1.98,11.5,2.06,W,0.22); pill(L,2.08,0.9,'메타 광고');
 T(s,'온라인 구매 대신 매장 교환 쿠폰을 노린다',{x:L+1.0,y:2.06,w:5,h:0.34,fontSize:13.5,bold:true});
 T(s,'하루 3만 원 × 14일 · 광고 세트 1개 (7일 50건 학습)',{x:L+FW-3.6,y:2.08,w:3.6,h:0.3,fontSize:7.8,color:G,align:'right'});
 {const n=5,gap=0.05,w=(FW-gap*(n-1))/n,cy=2.93;
  [['광고비','42만 원',BE,K,G,'일 3만 원 × 14일'],['노출','5.5만 회',LGR,K,G,'CPM 약 7,700원'],['클릭','1,000~1,300',GR,K,'2E5A31','× 클릭률 1.85~2.37%'],['쿠폰 발급','90~110건',DG,W,LGR,'× 리드 전환 8.78%'],['매장 교환','14~17명',HL,K,G,'× 교환율 15% (합격선)']].forEach((a,i)=>{
   const h=0.84-i*0.06,x=L+i*(w+gap),y=cy-h/2;
   s.addShape(p.ShapeType.homePlate,{x,y,w,h,fill:{color:a[2]},line:{color:a[2]}});
   T(s,a[0],{x:x+0.14,y:cy-0.27,w:w-0.4,h:0.18,fontSize:8,bold:true,color:a[4]});
   T(s,a[1],{x:x+0.14,y:cy-0.09,w:w-0.28,h:0.3,fontSize:14,bold:true,color:a[3]});
   T(s,a[5],{x:x+0.04,y:3.39,w:w-0.1,h:0.17,fontSize:7.4,color:i===4?K:G,bold:i===4});});}
 {const ly=3.7,X=d=>L+d/14*FW;
  s.addShape(p.ShapeType.line,{x:L,y:ly,w:FW,h:0,line:{color:K,width:1}});
  [[0,'D0',' 체험 릴스로 고른 소재 6개',0],[3,'D3',' 클릭률 1%↑ · 아니면 첫 3초 교체',0],[7,'D7',' 쿠폰 1건 6천 원↓',0],[14,'D14',' 교환율 15%↑ → 월 60~100만 원 확장',1]].forEach(a=>{const x=X(a[0]),d=a[3]?0.16:0.11;
   C(s,x-d/2,ly-d/2,d,a[3]?DG:K);
   T(s,[{text:a[1],options:{bold:true}},{text:a[2]}],a[3]?{x:x-2.6,y:ly+0.07,w:2.6,h:0.18,fontSize:7.4,align:'right'}:{x:x+(a[0]?0:0),y:ly+0.07,w:2.3,h:0.18,fontSize:7.4});});}
 RR(s,RX,2.1,RW,1.84,BG,0.16);
 T(s,'왜 매장 쿠폰인가',{x:RX+0.14,y:2.16,w:RW-0.28,h:0.26,fontSize:10,bold:true});
 {const k=1.62/51000;
  [['구매 1건 광고비 (펫 업종 중앙값)','5.1만 원',51000,RED],['쿠폰 교환 1명의 1년 가치','2.8만 원',28000,DG],['키트 첫 구매 이익','3,150원',3150,'A9A496']].forEach((r,i)=>{const y=2.46+i*0.4,w=r[2]*k;
   T(s,r[0],{x:RX+0.14,y,w:RW-0.28,h:0.17,fontSize:7.4,bold:true,color:G});
   s.addShape(p.ShapeType.rect,{x:RX+0.14,y:y+0.2,w,h:0.13,fill:{color:r[3]},line:{color:r[3]}});
   T(s,r[1],{x:RX+0.14+w+0.06,y:y+0.16,w:0.7,h:0.21,fontSize:9,bold:true,color:i===2?G:r[3]});});}
 T(s,'구매를 목표로 하면 1건마다 적자. 교환 가치 = 첫 구매 + 재구매 22.1% × 1년 11.4만',{x:RX+0.14,y:3.66,w:RW-0.28,h:0.26,fontSize:6.4,color:G,valign:'top'});
 // ── 2단: 계정 운영 · 릴스 자동화 공정
 RR(s,1.3,4.12,11.5,2.02,LGR,0.22); pill(L,4.22,0.9,'계정 운영');
 T(s,'릴스 월 8편, 도구가 돌리고 사람은 찍고 확인만',{x:L+1.0,y:4.2,w:5.2,h:0.34,fontSize:13.5,bold:true});
 T(s,'원물 3 · 급여 가이드 2 · 우리의 하루 2 · 후기 1\n화 · 금 19~21시 · 30~60초',{x:L+FW-2.9,y:4.19,w:2.9,h:0.36,fontSize:7.6,color:G,align:'right'});
 {const SX=2.14,SW=L+FW-SX,gap=0.06,cw=(SW-gap*5)/6,ty=4.96,th=0.56,py=5.58,ph=0.48;
  T(s,'도구',{x:L+0.17,y:ty,w:0.45,h:th,fontSize:9,bold:true,color:DG}); C(s,L,ty+th/2-0.06,0.12,DG);
  T(s,'사람',{x:L+0.17,y:py,w:0.45,h:ph,fontSize:9,bold:true}); C(s,L,py+ph/2-0.06,0.12,K);
  const steps=[['기획','LLM + 구글 시트','월 캘린더 · 후킹 3안 · 캡션','15분','입고 반영 · 승인'],
   ['촬영','','','60분','매장에서 주 1회 몰아 찍기'],
   ['편집','Vrew · Canva Pro','자막 · 컷 · 가이드 카드 일괄','30분','편당 10분 검수'],
   ['게시','Business Suite · Make','화 · 금 19시 예약 게시','0분','인기 음원 편만 앱에서'],
   ['응대','자동 응답 · ManyChat','FAQ · "쿠폰" 댓글 → DM','30분','건강 질문 · 불만'],
   ['리포트','Make → 구글 시트','게시 48시간 뒤 성과 기록','15분','다음 달 기획에 반영']];
  steps.forEach((a,i)=>{const x=SX+i*(cw+gap);
   s.addShape(p.ShapeType.homePlate,{x,y:4.62,w:cw,h:0.28,fill:{color:K},line:{color:K}});
   T(s,a[0],{x:x+0.1,y:4.62,w:cw-0.3,h:0.28,fontSize:8.6,bold:true,color:W});
   if(a[1]){RR(s,x,ty,cw,th,W,0.08);
    T(s,a[1],{x:x+0.08,y:ty+0.05,w:cw-0.12,h:0.19,fontSize:7.3,bold:true,color:DG});
    T(s,a[2],{x:x+0.08,y:ty+0.25,w:cw-0.12,h:0.28,fontSize:7.1,valign:'top'});}
   else{RR(s,x,ty,cw,th,BG,0.08);
    T(s,'자동화하지 않음',{x:x+0.08,y:ty+0.05,w:cw-0.12,h:0.19,fontSize:7.3,bold:true,color:G});
    T(s,'진짜 원물 · 진짜 급여 장면',{x:x+0.08,y:ty+0.25,w:cw-0.12,h:0.28,fontSize:7.1,color:G,valign:'top'});}
   RR(s,x,py,cw,ph,i===1?HL:W,0.08);
   T(s,a[3],{x:x+0.08,y:py+0.04,w:cw-0.12,h:0.22,fontSize:11,bold:true});
   T(s,a[4],{x:x+0.08,y:py+0.26,w:cw-0.12,h:0.19,fontSize:7.1,color:G});});}
 RR(s,RX,4.22,RW,1.84,W,0.16);
 T(s,'사람이 쓰는 시간 (추정)',{x:RX+0.14,y:4.28,w:RW-0.28,h:0.2,fontSize:8,bold:true,color:G});
 T(s,[hl('주 2.5시간')],{x:RX+0.14,y:4.48,w:RW-0.28,h:0.36,fontSize:20,bold:true,fontFace:F});
 {const bw=RW-0.28,k=bw/150;[[15,GR],[60,HL],[30,GR],[30,GR],[15,GR]].reduce((x,a)=>{
   s.addShape(p.ShapeType.rect,{x,y:4.9,w:a[0]*k,h:0.14,fill:{color:a[1]},line:{color:W,width:1}});return x+a[0]*k;},RX+0.14);}
 T(s,'촬영 60분(40%) + 검수 · 응대 · 기획 · 리포트',{x:RX+0.14,y:5.06,w:RW-0.28,h:0.17,fontSize:6.8,color:G});
 hr(RX+0.14,5.3,RW-0.28);
 T(s,'도구비',{x:RX+0.14,y:5.36,w:RW-0.28,h:0.18,fontSize:8,bold:true,color:G});
 T(s,'월 3만 원 이하',{x:RX+0.14,y:5.55,w:RW-0.28,h:0.26,fontSize:13,bold:true});
 T(s,'Canva Pro 연 9.9만 + ManyChat(선택) · 나머지 무료 플랜',{x:RX+0.14,y:5.82,w:RW-0.28,h:0.17,fontSize:6.6,color:G});}
sowhat(s,[{text:'광고는 '},hl('매장 교환율 15%'),{text:'를 넘을 때만 키우고, 계정은 '},hl('주 2.5시간'),{text:'으로 꾸준히 돌린다'}]);

// ===== 4.3 온라인
s=base(3,'4.3','인스타그램에서 다시 2030을 만난다',[{text:'펫페어에서 만난 2030이 다시 보는 곳이다. '},hl('펫플루언서 시딩'),{text:'과 '},hl('계정 운영'),{text:' 두 가지로 간다.'}],null);
{// 왼쪽: 왜 인스타 (작게)
 const lx=1.3,lw=2.45; RR(s,lx,2.12,lw,3.98,W,0.22);
 s.addImage({path:'art/ig_logo.png',x:lx+lw/2-0.42,y:2.3,w:0.84,h:0.84}); T(s,'왜 인스타그램인가',{x:lx,y:3.24,w:lw,h:0.26,fontSize:10.5,bold:true,align:'center'});
 [['1위','10~40대 전 세대 사용자 수 1위 앱','와이즈앱·리테일 2025'],['34.0%','펫페어를 안 경로 1위가 SNS','2026 케이펫페어 서울'],['72.3%','MZ세대의 인플루언서 추천 구매 경험','레뷰코퍼레이션 2025 2분기']].forEach((a,i)=>{const yy=3.6+i*0.8;
  s.addShape(p.ShapeType.line,{x:lx+0.16,y:yy-0.05,w:lw-0.32,h:0,line:{color:LN,width:0.5}});
  T(s,a[0],{x:lx+0.16,y:yy,w:0.78,h:0.36,fontSize:13,bold:true,fontFace:F}); T(s,a[1],{x:lx+0.94,y:yy,w:lw-1.08,h:0.36,fontSize:8.2,bold:true});
  T(s,'출처: '+a[2],{x:lx+0.16,y:yy+0.4,w:lw-0.3,h:0.2,fontSize:7,color:G});});
 // 가운데: 시딩 (크게)
 const mx=3.9,mw=5.35; RR(s,mx,2.12,mw,3.98,W,0.22); RR(s,mx+0.16,2.26,0.9,0.32,HL,0.16); T(s,'방법 1',{x:mx+0.16,y:2.26,w:0.9,h:0.32,fontSize:11,bold:true,align:'center'});
 T(s,'펫플루언서 시딩',{x:mx+1.16,y:2.24,w:2.4,h:0.36,fontSize:15,bold:true});
 T(s,'보호자가 운영하는 반려동물 계정 중 팬층이 있는 계정 · 평균 참여율 약 5%',{x:mx+0.18,y:2.66,w:mw-0.36,h:0.24,fontSize:8.8,color:G});
 [['달루카밥상','@dallucas_table · 팔로워 9.2만',1],['후보 계정 2','이름 · 사진 받는 대로'],['후보 계정 3','이름 · 사진 받는 대로']].forEach((a,i)=>{const cx=mx+0.95+i*1.72;
  C(s,cx-0.44,3.0,0.88,LN); if(a[2]) s.addImage({path:'art/prof_dalluca.png',x:cx-0.41,y:3.03,w:0.82,h:0.82}); else {C(s,cx-0.41,3.03,0.82,'ECE9E2'); T(s,'프로필\n사진',{x:cx-0.44,y:3.0,w:0.88,h:0.88,fontSize:7.5,color:'A39F94',align:'center'});}
  T(s,a[0],{x:cx-0.8,y:3.92,w:1.6,h:0.24,fontSize:10,bold:true,align:'center'}); T(s,a[1],{x:cx-0.8,y:4.14,w:1.6,h:0.2,fontSize:7.8,color:G,align:'center'});});
 T(s,'규모별 게시물 1건 단가 (추정)',{x:mx+0.18,y:4.42,w:mw-0.36,h:0.2,fontSize:8.8,color:G});
 [['나노 · 1만 미만','제품 제공',LGR],['1천~5천','5~10만 원',BE],['1만~5만','15~20만 원',BE],['10만 이상','50만 원~',BE]].forEach((r,i)=>{const x=mx+0.18+i*1.26; RR(s,x,4.64,1.2,0.56,r[2],0.1); T(s,r[0],{x,y:4.66,w:1.2,h:0.24,fontSize:8.3,align:'center'}); T(s,r[1],{x,y:4.9,w:1.2,h:0.26,fontSize:10,bold:true,align:'center'});});
 T(s,[{text:'우리 안  ',options:{bold:true}},{text:'나노 20명(제품 제공) + 1만~5만 5명 → '},hl('약 100~130만 원')],{x:mx+0.18,y:5.28,w:mw-0.36,h:0.26,fontSize:9.5});
 SRCR(mx+0.18,5.6,mw-0.36,'계정: 인스타그램 공개 프로필 화면 (2026-11-30 조회) · 참여율: Sprout Social · 단가: 크몽 섭외 비용 가이드 (2025-09), 태그바이. 우리 안은 팀 추정');
 // 오른쪽: 계정 운영
 const rx=9.4,rw=3.4; RR(s,rx,2.12,rw,3.98,LGR,0.22); RR(s,rx+0.14,2.26,0.9,0.32,HL,0.16); T(s,'방법 2',{x:rx+0.14,y:2.26,w:0.9,h:0.32,fontSize:11,bold:true,align:'center'});
 T(s,'초록반려 계정 운영',{x:rx+1.12,y:2.24,w:2.2,h:0.36,fontSize:13.5,bold:true});
 {const ih=3.36,iw=ih*941/1672; s.addImage({path:'art/insta.png',x:rx+rw-iw-0.1,y:2.68,w:iw,h:ih});}
 [['오늘의 원물','닭안심 · 단호박을\n한 장씩 소개'],['급여 가이드','체중별 하루 양,\n처음 주는 법'],['우리의 하루','고객 반려견 사진\n(동의 후)']].forEach((a,i)=>{const yy=2.78+i*0.8; T(s,a[0],{x:rx+0.16,y:yy,w:1.3,h:0.26,fontSize:10,bold:true}); T(s,a[1],{x:rx+0.16,y:yy+0.26,w:1.3,h:0.4,fontSize:8,valign:'top'});});
 T(s,'출처: 팀 제안. 화면은 AI 가상 시안, 운영 주체는 미정',{x:rx+0.16,y:5.3,w:1.3,h:0.6,fontSize:7.2,color:G,valign:'top'});}
sowhat(s,[{text:'큰 광고 한 번보다, '},hl('작은 계정 여러 곳'),{text:'에서 동시에 보이게 한다'}]);

// ===== 4.4 오프라인
s=base(3,'4.4','매장 안에서 보호자의 궁금증에 답한다',[{text:'이미 오는 '},hl('단골 손님(4060)'),{text:'이 대상이다. '},hl('반려견 모양 QR · 바코드'),{text:'와 '},hl('고객 반려견 지면 광고'),{text:'로 매장을 바꾼다.'}],null);
{const IW=6.6,IH=IW*941/1672,IX=3.85,IY=2.2; s.addImage({path:'art/scene_hl.png',x:IX,y:IY,w:IW,h:IH});
 const fx=f=>IX+IW*f,fy=f=>IY+IH*f,WT=0.055;
 const frame=(x1,y1,x2,y2)=>{const X1=fx(x1),Y1=fy(y1),X2=fx(x2),Y2=fy(y2); [[X1,Y1,X2-X1,WT],[X1,Y2-WT,X2-X1,WT],[X1,Y1,WT,Y2-Y1],[X2-WT,Y1,WT,Y2-Y1]].forEach(r=>s.addShape(p.ShapeType.rect,{x:r[0],y:r[1],w:r[2],h:r[3],fill:{color:W},line:{color:W}}));};
 const badge=(x,y,n)=>{C(s,x-0.17,y-0.17,0.34,K); T(s,String(n),{x:x-0.17,y:y-0.17,w:0.34,h:0.34,fontSize:11,bold:true,color:W,align:'center'});};
 const dln=(x1,x2,y)=>s.addShape(p.ShapeType.line,{x:Math.min(x1,x2),y,w:Math.abs(x2-x1),h:0,line:{color:K,width:1.25,dashType:'dash'}});
 // 이유 3가지: 여자 오른쪽
 const ox=fx(0.488),oy=fy(0.50),ow=fx(0.648)-fx(0.488),oh=fy(0.965)-fy(0.50); RR(s,ox,oy,ow,oh,W,0.08);
 T(s,'왜 이 질문인가',{x:ox+0.06,y:oy+0.04,w:ow-0.1,h:0.18,fontSize:7,bold:true,color:G});
 [['급여 73회','줘도 되는지,\n얼마나 주는지 묻는다'],['3개 / 917개','인증어로는\n검색하지 않는다'],['92.1%','매장 반려 손님은\n40대 이상']].forEach((a,i)=>{const yy=oy+0.24+i*0.5; T(s,i===0?[hl(a[0])]:a[0],{x:ox+0.06,y:yy,w:ow-0.1,h:0.19,fontSize:8.2,bold:true}); T(s,a[1],{x:ox+0.06,y:yy+0.19,w:ow-0.1,h:0.28,fontSize:6.3,valign:'top'});});
 // 카드 1 (왼쪽 위): 보호자
 const lx=1.3,lw=2.4; RR(s,lx,2.2,lw,1.2,W,0.2); badge(lx+0.3,2.46,1); T(s,'단골의 질문',{x:lx+0.56,y:2.28,w:lw-0.66,h:0.36,fontSize:13,bold:true});
 RR(s,lx+0.14,2.72,lw-0.28,0.34,K,0.17); RR(s,lx+0.16,2.74,lw-0.32,0.3,W,0.15); C(s,lx+0.27,2.82,0.13,K); C(s,lx+0.295,2.845,0.08,W); s.addShape(p.ShapeType.line,{x:lx+0.375,y:2.925,w:0.065,h:0.065,line:{color:K,width:1.5}}); T(s,'이거 강아지한테 먹여도 되나요?',{x:lx+0.5,y:2.74,w:lw-0.7,h:0.3,fontSize:8.6,bold:true});
 T(s,'원물을 집어 든 4060 단골이 찾아보는 순간',{x:lx+0.16,y:3.1,w:lw-0.3,h:0.24,fontSize:7.8,color:G});
 dln(lx+lw,fx(0.262),fy(0.2)); badge(fx(0.262),fy(0.2),1);
 // 카드 2 (왼쪽 아래): QR
 RR(s,lx,3.52,lw,2.4,W,0.2); badge(lx+0.3,3.78,2); T(s,'반려견 모양 QR · 바코드',{x:lx+0.56,y:3.6,w:lw-0.62,h:0.36,fontSize:11.5,bold:true});
 {const iw=lw-0.3,ih=iw*798/1550; s.addImage({path:'art/qr_products.png',x:lx+0.15,y:4.02,w:iw,h:ih});}
 T(s,'· 찍으면 견종 · 체중별 하루 양과 빈도',{x:lx+0.14,y:5.14,w:lw-0.2,h:0.22,fontSize:8.2}); T(s,'· 초록반려와 사람용 원물에 함께 붙인다',{x:lx+0.14,y:5.36,w:lw-0.2,h:0.22,fontSize:8.2});
 T(s,[hl('스티커 한 장'),{text:'이라 큰 돈이 들지 않는다'}],{x:lx+0.14,y:5.62,w:lw-0.2,h:0.22,fontSize:8.5,bold:true});
 dln(lx+lw,fx(0.1),fy(0.66)); badge(fx(0.1),fy(0.66),2);
 // 카드 3 (오른쪽): 포스터
 const rx=10.6,rw=2.2; RR(s,rx,2.2,rw,3.72,LGR,0.2); badge(rx+0.3,2.48,3); T(s,'고객 반려견\n지면 광고',{x:rx+0.56,y:2.26,w:rw-0.64,h:0.56,fontSize:13,bold:true});
 ['단골의 반려견이 모델이 된다','매장 벽과 계산대 옆에 건다','사진은 보호자 동의를 받고 쓴다'].forEach((t,i)=>T(s,'· '+t,{x:rx+0.14,y:3.0+i*0.5,w:rw-0.26,h:0.46,fontSize:8.8,valign:'top'}));
 T(s,[hl('인쇄비만'),{text:' 든다'}],{x:rx+0.14,y:4.52,w:rw-0.26,h:0.24,fontSize:9,bold:true});
 T(s,'이미 오는 손님에게, 매장 전체가 초록반려를 알리는 자리가 된다',{x:rx+0.14,y:4.86,w:rw-0.26,h:0.7,fontSize:8.6,valign:'top'});
 dln(fx(0.808),rx,fy(0.21)); badge(fx(0.808),fy(0.21),3);
 SRCR(1.3,5.98,11.5,'검색 근거: 네이버 블로그 제목 · 자동완성 917개 (2026-11 자체 수집), 내부 영수증 2,711건 (직영 71곳) · 방법 1 · 2는 팀 제안. 가운데는 AI로 만든 개념 이미지이며 QR은 실제로 찍히지 않는다');}
sowhat(s,[{text:'스티커 한 장과 포스터 한 장. '},hl('큰 돈을 들이지 않고'),{text:' 매장 전체가 초록반려를 알린다'}]);
}
// ===== 5 기대효과
{const DG='2E7D3A',RED='D62828';
s=base(4,'5','멈췄던 자리에서, 더 단단하게 다시 시작한다',[{text:'새 상품의 판매 예측이 아니라, '},hl('이미 팔렸던 실적'),{text:'을 기준선으로 놓고 계산했다. 가정은 모두 적었다.'}],null);
{// 왼쪽: 계산
 RR(s,1.3,2.08,7.25,4.02,W,0.22); T(s,[{text:'5.1  ',options:{color:G}},{text:'예상 매출과 이익 (직영 기준, 연간)'}],{x:1.48,y:2.16,w:5,h:0.3,fontSize:12,bold:true});
 // 식
 const fy=2.58; [['매장 1곳 · 월','반려 매출'],['×'],['71곳','반려를 팔았던 직영'],['×'],['12개월',''],['='],['연 매출','부가세 포함'],['→'],['매출총이익','÷ 1.1 × 35%']].reduce((x,a)=>{const op=a.length===1,w=op?0.3:(a[0].length>5?1.25:0.95);
  if(op) T(s,a[0],{x,y:fy,w,h:0.5,fontSize:14,bold:true,align:'center',fontFace:F}); else {RR(s,x,fy,w,0.5,BG,0.1); T(s,a[0],{x,y:fy+0.03,w,h:0.26,fontSize:9.5,bold:true,align:'center'}); T(s,a[1],{x,y:fy+0.27,w,h:0.2,fontSize:6.8,color:G,align:'center'});}
  return x+w+0.04;},1.48);
 // 시나리오 2개
 const k=4.0/10054;
 [['기준선','예전 평균 그대로','5.8만 원',4942,1572,BE,'직영 71곳 정상 판매기 평균 (판매 0원인 달 포함)'],['정점 수준','공급이 정상이던 달','11.8만 원',10054,3199,GR,'2025-04 정점: 월 801만 원 ÷ 68곳',1]].forEach((a,i)=>{const yy=3.3+i*1.02,on=a[7];
  T(s,a[0],{x:1.48,y:yy,w:1.25,h:0.28,fontSize:12,bold:true}); T(s,a[1],{x:1.48,y:yy+0.27,w:1.3,h:0.2,fontSize:8,color:G});
  T(s,a[2],{x:2.72,y:yy,w:0.95,h:0.3,fontSize:11,bold:true}); T(s,'매장 · 월',{x:2.72,y:yy+0.27,w:0.95,h:0.2,fontSize:7.5,color:G});
  s.addShape(p.ShapeType.rect,{x:3.7,y:yy+0.03,w:a[3]*k,h:0.28,fill:{color:a[5]},line:{color:a[5]}}); s.addShape(p.ShapeType.rect,{x:3.7,y:yy+0.03,w:a[4]*k,h:0.28,fill:{color:on?DG:'A39F94'},line:{color:on?DG:'A39F94'}});
  T(s,on?[hl('연 '+(a[3]>=10000?'1억 54만 원':a[3].toLocaleString()+'만 원'))]:'연 '+a[3].toLocaleString()+'만 원',{x:3.7+a[3]*k+0.08-(on?1.75:0),y:yy+(on?0.34:0.02),w:1.7,h:0.3,fontSize:on?12:11,bold:true,align:on?'right':'left'});
  if(on) T(s,'이익 '+a[4].toLocaleString()+'만 원',{x:3.76,y:yy+0.03,w:1.6,h:0.28,fontSize:8.3,bold:true,color:W}); else T(s,'이익 '+a[4].toLocaleString()+'만 원',{x:3.7+a[3]*k+1.55,y:yy+0.02,w:1.6,h:0.3,fontSize:9.5,bold:true,color:G});
  T(s,'근거: '+a[6],{x:3.7,y:yy+(on?0.36:0.34),w:on?2.3:4.6,h:0.2,fontSize:7.3,color:G});});
 s.addShape(p.ShapeType.line,{x:1.48,y:5.34,w:6.9,h:0,line:{color:LN,width:0.75}});
 T(s,[{text:'얼마나 팔아야 하나  ',options:{bold:true}},{text:'닭안심 팩(6,900원)으로 환산하면 매장 한 곳에서 '},{text:'월 8~17팩',options:{bold:true}},{text:', 주 2~4팩이다'}],{x:1.48,y:5.4,w:6.9,h:0.26,fontSize:9.3});
 T(s,[{text:'파일럿  ',options:{bold:true}},{text:'6곳 × 3개월이면 매출 104만~212만 원. 파일럿은 벌기 위한 것이 아니라 확인하는 단계다'}],{x:1.48,y:5.66,w:6.9,h:0.26,fontSize:9.3});
 // 오른쪽: 기대효과
 RR(s,8.7,2.08,4.1,4.02,LGR,0.22); T(s,[{text:'5.2  ',options:{color:G}},{text:'매출 밖의 기대효과'}],{x:8.88,y:2.16,w:3.7,h:0.3,fontSize:12,bold:true});
 [['72.5%','반려 영수증이 다른 상품과 함께 담긴다','반려 손님은 장바구니 손님','내부 영수증 (직영 71곳, 정상 판매기)'],['7~8년','노령견으로 사는 기간이 곧 구매 기간','한 번 잡은 고객이 오래 남는다','국립축산과학원 인터뷰, 머니투데이 2024-06-23'],['60~180명','펫페어 단계별 전환 단골 (추정)','매장에 없던 2030이 들어온다','팀 손익 시뮬레이션 (전환율 15~20% 가정)'],['폐기 0개','예전 반려 상품의 소진율 100.9%','들여놓은 만큼 팔려 재고 부담이 작다','내부 입출고 기록 2024-12~2026-10 (직영)']].forEach((a,i)=>{const yy=2.56+i*0.86;
  RR(s,8.88,yy,3.74,0.78,W,0.14); T(s,a[0],{x:8.98,y:yy+0.04,w:1.2,h:0.4,fontSize:a[0].length>5?11.5:14,bold:true,fontFace:F}); T(s,a[1],{x:10.16,y:yy+0.05,w:2.4,h:0.22,fontSize:8.3,bold:true}); T(s,a[2],{x:10.16,y:yy+0.27,w:2.4,h:0.2,fontSize:8,color:G});
  T(s,'출처: '+a[3],{x:8.98,y:yy+0.52,w:3.56,h:0.2,fontSize:6.8,color:G});});
 SRCR(1.3,6.1,11.5,'기준선 5.8만 원 · 71곳: 내부 판매 원장 (직영, 정상 판매기 평균) · 정점 11.8만 원: 2025-04 직영 판매 집계 (801만 원 ÷ 68곳) · 유통마진 35%는 가정. 이익은 매출총이익이며 마케팅비 · 물류비 차감 전');}
sowhat(s,[{text:'직영 전체로 넓히면, 파일럿 예산 500만 원은 '},hl('약 2~4개월 치 이익'),{text:'으로 회수된다'}]);
}
p.writeFile({fileName:'초록반려_발표_19장.pptx'}).then(()=>console.log('ok',PG));
