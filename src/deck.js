const pptxgen=require('pptxgenjs');
const BG='F6F4F0',GR='91E092',LGR='CFF0CB',BE='E5E1D7',HL='D9F56B',K='111111',G='6B6B66',W='FFFFFF',LN='BDB9AE';
const F='Pretendard';
const p=new pptxgen(); p.layout='LAYOUT_WIDE'; p.title='초록반려 원물 토핑';
const SEC=[['01','내부 분석'],['02','외부 시장'],['03','상품'],['04','마케팅'],['05','검증']];
let PG=0;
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
  T(s,tag,{x:1.3,y:0.38,w:2,h:0.3,fontSize:13,bold:true,color:G});
  T(s,title,{x:1.3,y:0.68,w:11.5,h:0.72,fontSize:30});
  if(lead) T(s,lead,{x:1.3,y:1.42,w:11.5,h:0.5,fontSize:16});
  if(src) T(s,'출처: '+src,{x:1.3,y:7.08,w:10.6,h:0.3,fontSize:9.5,color:G});
  T(s,String(PG),{x:12.2,y:7.08,w:0.7,h:0.3,fontSize:11,color:G,align:'right'});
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
C(s,6.9,-1.6,10.4,GR); s.addShape(p.ShapeType.ellipse,{x:8.0,y:1.2,w:5.0,h:5.0,fill:{color:BE},line:{color:W,width:6}});
T(s,'[사진 자리]',{x:8.0,y:1.2,w:5.0,h:5.0,fontSize:18,color:G,align:'center'});
T(s,[hl('초록반려'),{text:'\n원물 토핑',options:{bold:true}}],{x:0.9,y:1.0,w:6,h:2.6,fontSize:66,valign:'top'});
T(s,'먹던 사료 위에 얹는 원물 한 가지,\n매장 단골의 반려견부터 시작합니다.',{x:0.9,y:3.7,w:6,h:0.9,fontSize:18,valign:'top'});
T(s,'초록마을 × CODE 산학협력 6조',{x:0.9,y:5.5,w:5,h:0.4,fontSize:15,bold:true});
s.addShape(p.ShapeType.line,{x:0.9,y:5.95,w:3.6,h:0,line:{color:K,width:0.75}});
T(s,'2026년 12월 4일\n[팀원 이름]',{x:0.9,y:6.05,w:5,h:0.7,fontSize:13,valign:'top'});
// 2 contents
s=p.addSlide(); PG++; s.background={color:BG};
T(s,'오늘의 발표 순서',{x:0,y:0.7,w:13.333,h:0.8,fontSize:32,align:'center'});
s.addShape(p.ShapeType.line,{x:1.2,y:4.3,w:10.9,h:0,line:{color:K,width:0.75}});
[['01','초록마을 내부 분석','예전 반려 상품 · 영수증\n왜 끊겼나'],['02','외부 시장 분석','시장 · 타깃 · SWOT'],['03','상품 라인업','원물 토핑 정의 · 초록베베\n상품군 · 가격 · 진열'],['04','마케팅','키워드 · IMC\n동네 커뮤니티 · 펫페어'],['05','검증과 예산','파일럿 6곳 · 판정 기준\n500만 원 이내']].forEach((a,i)=>{const x=1.45+i*2.18;
  C(s,x+0.25,1.9,1.7,i%2?LGR:GR); T(s,a[0],{x:x+0.25,y:1.9,w:1.7,h:1.7,fontSize:34,bold:true,align:'center'});
  C(s,x+1.04,4.24,0.12,K);
  T(s,a[1],{x:x-0.1,y:4.6,w:2.4,h:0.45,fontSize:17,bold:true,align:'center'});
  T(s,a[2],{x:x-0.1,y:5.1,w:2.4,h:0.8,fontSize:12.5,color:G,align:'center',valign:'top'});});
T(s,String(PG),{x:12.2,y:7.08,w:0.7,h:0.3,fontSize:11,color:G,align:'right'});
// ===== 제안 (임시)
const SRCR=(x,y,w,t)=>T(s,'출처: '+t,{x,y,w,h:0.3,fontSize:7.5,color:'D62828',valign:'top'});
s=base(0,'제안',' ',null,null);
C(s,4.2,1.35,5.0,GR);
T(s,'우리가 제안하는 것은',{x:1.3,y:2.55,w:11.5,h:0.5,fontSize:18,align:'center'});
T(s,'원물 토핑입니다!',{x:1.3,y:3.1,w:11.5,h:1.3,fontSize:66,bold:true,align:'center'});
T(s,'먹던 사료 위에 얹는 원물 한 가지',{x:1.3,y:4.45,w:11.5,h:0.5,fontSize:17,align:'center'});

const seg2=(x1,y1,x2,y2,c,wd)=>{const up=y2<y1; s.addShape(p.ShapeType.line,{x:x1,y:Math.min(y1,y2),w:x2-x1,h:Math.abs(y2-y1)||0.0001,flipV:up,line:{color:c,width:wd||2}});};
// ===== 4쪽 (1.1)
s=base(0,'1.1','예전 반려 상품은 어땠을까: 들여놓은 만큼 다 팔렸다',[{text:'초록마을이 팔았던 반려 8개 상품을 다시 들여다봤다. '},hl('갈수록 더 팔렸고'),{text:', 산 사람은 다시 샀다.'}],null);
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
 SRCR(1.3,5.86,6.0,'내부 영수증 2024-12~2026-01, 직영 매장, 50대·60대 이상 회원 기준. 값 = 월 포함률 ÷ 출시 0~2개월 평균 (상원)');
 // 오른쪽 수치
 [['100.9%','소진율','입고 5,697개, 판매 5,751개. 거래 종료 상품 53개 중 15위',1],['0개','정상 판매기 폐기','같은 시기 출시 비교군 51개 중 공동 1위'],['22.1%','같은 달 재구매율 · 닭가슴살 저키','같은 시기 신상품 90개 중 7위. 오리안심 저키 19.6% (12위)'],['1.98%','결품률','팔던 기간에는 물건이 거의 끊기지 않았다 (51개 중 19위)']].forEach((a,i)=>{const yy=2.32+i*0.9;
  RR(s,7.5,yy,5.3,0.82,i===0?LGR:W,0.18); T(s,a[3]?[hl(a[0])]:a[0],{x:7.68,y:yy,w:1.75,h:0.82,fontSize:23,bold:true});
  T(s,a[1],{x:9.4,y:yy+0.1,w:3.3,h:0.3,fontSize:12,bold:true}); T(s,a[2],{x:9.4,y:yy+0.41,w:3.3,h:0.3,fontSize:8.8,color:G});});
 SRCR(7.5,5.94,5.3,'내부 재고 기록·판매 원장 2024-12~2026-10, 직영 71곳. 회원 월 집계 2024-12~2025-05 (상원). 소진율 100% 초과는 자료 기간 전 미기록 재고 때문');}
sowhat(s,[{text:'신상품은 보통 식는데, 반려 상품은 '},hl('갈수록 더 팔렸다'),{text:'. 단일 원료 저키는 다시 샀다'}]);

// ===== 5쪽 (1.2)
s=base(0,'1.2','영수증과 장바구니: 장 보며 담는 단일 원료 간식이었다',[{text:'반려 상품이 담긴 영수증을 뜯어 보면 '},hl('누가, 어떻게, 얼마에'),{text:' 샀는지가 보인다.'}],null);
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
 SRCR(1.4,6.17,3.75,'내부 영수증·판매 원장(부가세 포함), 직영 71곳, 정상 판매기 (상원)');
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
 SRCR(px,5.5,3.6,'내부 영수증 2024-12 이후, 직영 71곳, 정상 판매기. 20대 이하는 50건 미만으로 제외 (상원)');
 // PB 기준
 RR(s,9.4,2.1,3.4,4.0,LGR,0.22); T(s,'그래서 PB의 기준 세 가지',{x:9.58,y:2.2,w:3.1,h:0.3,fontSize:11.5,bold:true});
 [['단일 원료','단일 원료 저키에서 재구매(22.1%)와 판매 유지를 확인'],['매장 장바구니','72.5%가 장을 보며 함께 담았다'],['40대 이상, 핵심 50대','50대 영수증의 반려 포함이 평균의 1.65배']].forEach((a,i)=>{const yy=2.62+i*1.08;
  RR(s,9.58,yy,3.04,0.96,W,0.16); C(s,9.7,yy+0.12,0.4,HL); T(s,String(i+1),{x:9.7,y:yy+0.12,w:0.4,h:0.4,fontSize:12.5,bold:true,align:'center',fontFace:FT});
  T(s,a[0],{x:10.2,y:yy+0.1,w:2.35,h:0.42,fontSize:13.5,bold:true}); T(s,a[1],{x:9.72,y:yy+0.54,w:2.8,h:0.38,fontSize:9,color:G,valign:'top'});});}
sowhat(s,[{text:'단일 원료 간식을, '},hl('장 보는 매장에서 정가 가까이'),{text:' 샀다. 이 세 가지가 PB의 기준이 된다'}]);
{
// 2.2
const IN=[1505,455,480,590,785,645,418,505,287,35,58,32,50,50,42,15,3,8,0,0,0,0,0];
const SA=[290,475,445,620,735,650,565,538,462,275,182,130,95,85,48,52,43,22,25,6,4,6,5];
const OOS=[2,2,2.5,2.5,4.5,4.5,7.5,12.5,20,32,42,50,55,61.5,67,71,75.5,78,80.5,82.5,85,86,86];
const TT2='반려는 안 팔린 것이 아니라, 입고가 끊겨 못 판 것이다';
const LD2=[{text:'시장은 커졌는데 초록마을의 반려 매출은 사라졌다. 수요가 아니라 '},hl('공급이 끊긴 것'),{text:'이다.'}];
const SR2='매장 입출고 자료 2024.12~2026.10 (직영, 매장 간 이동 포함). 재고는 입출고로 다시 만든 추정치. 그림은 백지 PPT 14쪽(분석 노트북 5-3장)을 옮겨 그림';
const SW2=[{text:"'반려는 안 팔린다'가 아니라 "},hl("'공급이 끊겨 못 팔았다'"),{text:'. 공급만 이어지면 다시 시험할 가치가 있다'}];
const seg=(x1,y1,x2,y2,c,wd)=>{const up=y2<y1; s.addShape(p.ShapeType.line,{x:x1,y:Math.min(y1,y2),w:x2-x1,h:Math.abs(y2-y1)||0.0001,flipV:up,line:{color:c,width:wd||2}});};
const strip=(y)=>{RR(s,1.3,y,11.5,0.46,W,0.2); T(s,[{text:'살 사람과 시장은 그대로:  ',options:{color:G}},{text:'회원 매출 중 4060 89.7%',options:{bold:true}},{text:'  ·  '},{text:'반려만 산 영수증 27.5%',options:{bold:true}},{text:'  ·  '},{text:'펫푸드 시장 6년 사이 1.8배',options:{bold:true}}],{x:1.5,y,w:11.1,h:0.46,fontSize:11,align:'center'});};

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
s=base(1,'2.1','펫푸드 시장은 커지는데, 개는 늘지 않고 나이가 든다',[{text:'분자(시장)는 커지고 분모(개의 수)는 그대로다. '},hl('한 마리에 쓰는 돈'),{text:'이 늘고, 그 한 마리와 '},hl('함께하는 시간'),{text:'도 길어진다.'}],null);
{const L=3.72;
 T(s,'분자 · 펫푸드 시장',{x:1.4,y:2.05,w:3,h:0.24,fontSize:10.5,color:G});
 s.addShape(p.ShapeType.round2SameRect,{x:2.95,y:L-0.62,w:1.35,h:0.62,fill:{color:LGR},line:{color:LGR}}); T(s,'0.96조 원',{x:2.95,y:L-0.62,w:1.35,h:0.62,fontSize:12.5,bold:true,color:G,align:'center'}); T(s,'2018',{x:2.35,y:L-0.34,w:0.55,h:0.26,fontSize:9.5,color:G,align:'right'});
 s.addShape(p.ShapeType.round2SameRect,{x:4.45,y:L-1.28,w:1.75,h:1.28,fill:{color:GR},line:{color:GR}}); T(s,'1.98조 원',{x:4.45,y:L-1.2,w:1.75,h:0.62,fontSize:22,bold:true,align:'center'}); T(s,'2023 · 연 15.6% 성장',{x:4.45,y:L-0.56,w:1.75,h:0.34,fontSize:9.5,bold:true,align:'center'});
 s.addShape(p.ShapeType.rect,{x:1.4,y:L,w:4.9,h:0.06,fill:{color:K},line:{color:K}});
 T(s,'분모 · 반려견 수',{x:1.4,y:L+0.16,w:1.5,h:0.36,fontSize:10.5,color:G});
 s.addShape(p.ShapeType.rect,{x:2.95,y:L+0.16,w:1.35,h:0.36,fill:{color:BE},line:{color:BE}}); T(s,'556만 마리',{x:2.95,y:L+0.16,w:1.35,h:0.36,fontSize:10.5,bold:true,color:G,align:'center'});
 s.addShape(p.ShapeType.rect,{x:4.45,y:L+0.16,w:1.75,h:0.355,fill:{color:BE},line:{color:BE}}); T(s,'546만 · ▼ 1.7%',{x:4.45,y:L+0.16,w:1.75,h:0.355,fontSize:10.5,bold:true,color:G,align:'center'});
 T(s,'2023',{x:2.95,y:L+0.54,w:1.35,h:0.2,fontSize:8.5,color:G,align:'center'}); T(s,'2024',{x:4.45,y:L+0.54,w:1.75,h:0.2,fontSize:8.5,color:G,align:'center'});
 T(s,'=',{x:6.3,y:L-0.42,w:0.5,h:0.7,fontSize:34,bold:true,align:'center'});
 // 한 마리에 쓰는 돈
 RR(s,6.85,2.3,2.45,2.25,HL,0.25);
 T(s,'한 마리에\n쓰는 돈 ▲',{x:6.85,y:2.4,w:2.45,h:0.9,fontSize:21,bold:true,align:'center'});
 T(s,'월 양육비',{x:6.85,y:3.32,w:2.45,h:0.22,fontSize:9.5,align:'center'});
 T(s,'14.0만 → 19.4만 원',{x:6.85,y:3.54,w:2.45,h:0.34,fontSize:14,bold:true,align:'center'});
 T(s,'2021 → 2025 · 식비 비중 57.6%',{x:6.85,y:3.9,w:2.45,h:0.24,fontSize:9,align:'center'});
 T(s,'×',{x:9.3,y:L-0.42,w:0.5,h:0.7,fontSize:30,bold:true,align:'center'});
 // 함께하는 시간
 RR(s,9.85,2.3,2.95,2.25,GR,0.25);
 T(s,'함께하는\n시간 ▲',{x:9.85,y:2.36,w:2.95,h:0.8,fontSize:20,bold:true,align:'center'});
 T(s,'평균 기대수명 약 13세 (1~2년 늘어남)',{x:9.85,y:3.16,w:2.95,h:0.26,fontSize:10.5,bold:true,align:'center'});
 T(s,'노령견으로 7~8년 이상 · 9세 이상 26.8%',{x:9.85,y:3.41,w:2.95,h:0.22,fontSize:8.8,align:'center'});
 s.addShape(p.ShapeType.line,{x:10.2,y:3.7,w:2.25,h:0,line:{color:K,width:0.75}});
 T(s,'나이 들면 먹는 것을 바꾼다',{x:9.85,y:3.74,w:2.95,h:0.24,fontSize:9.5,bold:true,align:'center'});
 T(s,[{text:'84.7%',options:{bold:true,fontSize:13}},{text:'  노령견 가구가 식단으로 대응'}],{x:9.85,y:3.97,w:2.95,h:0.26,fontSize:8.8,align:'center'});
 T(s,'그중 1위는 사료 교체 50.4%',{x:9.85,y:4.22,w:2.95,h:0.2,fontSize:8.3,align:'center'});
 SRCR(1.4,4.6,11.4,'시장: 유로모니터, 데일리벳 2019-04 · 2024-06 (상원). 반려견 수 · 월 양육비 · 식비 비중: KB경영연구소 한국 반려동물 보고서 2023 · 2025. 기대수명: 국립축산과학원 인터뷰, 머니투데이 2024-06-23. 9세 이상: 농식품부 2024. 식단 대응: 데일리벳 (백지 PPT)');
 // lock-in 비교
 T(s,'그래서 한 번 잡은 고객이 오래 남는다 (lock-in)',{x:1.3,y:4.92,w:6,h:0.24,fontSize:10.5,color:G});
 RR(s,1.3,5.2,5.65,0.9,W,0.18); chip2(1.44,5.3,1.25,'초록베베',BE);
 T(s,'이유식 시기가 지나면 고객이 졸업한다',{x:2.8,y:5.28,w:4.0,h:0.34,fontSize:11.5,bold:true}); T(s,'매번 새로운 젊은 육아 고객을 찾아와야 한다',{x:1.46,y:5.68,w:5.3,h:0.3,fontSize:10,color:G});
 for(let i=0;i<5;i++){RR(s,5.05+i*0.36,5.72,0.3,0.2,i===0?K:BG,0.05);}
 s.addShape(p.ShapeType.rightArrow,{x:7.0,y:5.5,w:0.3,h:0.3,fill:{color:GR},line:{color:GR}});
 RR(s,7.35,5.2,5.45,0.9,LGR,0.18); chip2(7.49,5.3,1.25,'초록반려',HL);
 T(s,'같은 보호자가 여러 해 동안 다시 산다',{x:8.85,y:5.28,w:3.9,h:0.34,fontSize:11.5,bold:true}); T(s,'노령견으로 사는 7~8년이 구매 기간',{x:7.51,y:5.68,w:3.4,h:0.3,fontSize:10});
 for(let i=0;i<5;i++){RR(s,10.9+i*0.36,5.72,0.3,0.2,'2E7D3A',0.05);}}
sowhat(s,[{text:'마리 수는 정체 · 한 마리에 쓰는 돈은 증가 · 펫푸드의 '},hl('lock-in effect')]);

// ===== 8쪽 타깃
s=base(1,'2.2','노령견을 키우는 한 가족 안에 세 보호자가 있다',[{text:'이미 매장에서 만나는 '},hl('4050'),{text:'은 오프라인으로, '},hl('2030'),{text:'은 온라인과 펫페어로 공략한다.'}],null);
{const pw=4.0,ph=pw*604/866,px=6.95-pw/2,py=5.5-ph,k=pw/866;
 s.addImage({path:'art/family_tint.png',x:px,y:py,w:pw,h:ph});
 // 영역 꼬리표
 RR(s,1.3,2.08,3.35,0.34,K,0.17); T(s,'온라인 · 펫페어 공략 대상',{x:1.3,y:2.08,w:3.35,h:0.34,fontSize:11,bold:true,align:'center',color:W});
 RR(s,9.25,2.08,3.55,0.34,K,0.17); T(s,'오프라인(매장) 공략 대상',{x:9.25,y:2.08,w:3.55,h:0.34,fontSize:11,bold:true,align:'center',color:W});
 const card=(x,y,w,h,c,tag,name,quote,rows,src)=>{RR(s,x,y,w,h,c,0.2); C(s,x+0.14,y+0.12,0.4,W); T(s,tag,{x:x+0.14,y:y+0.12,w:0.4,h:0.4,fontSize:13,bold:true,align:'center',fontFace:FT});
  T(s,name,{x:x+0.64,y:y+0.1,w:w-0.75,h:0.44,fontSize:13.5,bold:true});
  RR(s,x+0.14,y+0.6,w-0.28,0.3,W,0.15); T(s,'“'+quote+'”',{x:x+0.24,y:y+0.6,w:w-0.48,h:0.3,fontSize:9.3,bold:true});
  rows.forEach((r,i)=>{T(s,r[0],{x:x+0.16,y:y+0.96+i*0.28,w:0.95,h:0.26,fontSize:12,bold:true}); T(s,r[1],{x:x+1.1,y:y+0.96+i*0.28,w:w-1.22,h:0.26,fontSize:8.8});});
  T(s,'출처: '+src,{x:x+0.16,y:y+h-0.22,w:w-0.3,h:0.18,fontSize:7,color:'D62828'});};
 card(1.3,2.52,3.35,2.72,BE,'C','2030 1인 반려인','SNS나 펫페어에서만 보던 제품을 내 반려견에게',[['6.1%','매장 반려 영수증 중 30대'],['55.1%','펫페어 참관객 중 20·30대'],['34.0%','행사를 알게 된 경로 1위 SNS'],['30.9%','2위 포털 검색'],['77.7%','참관객의 반려동물이 강아지']],'내부 영수증 직영 71곳 (상원) · 2026 케이펫페어 서울 결과보고서');
 card(9.25,2.52,3.55,1.74,HL,'A','매장 단골 50대 보호자','내 아이에게 초록베베(유기농)를 먹이던 그 마음으로',[['1.65배','50대 영수증의 반려 포함 (1만 건당 33.9건)'],['45.3%','연령 확인 반려 영수증 중 50대']],'내부 영수증 2024-12 이후, 직영 71곳 (상원)');
 card(9.25,4.36,3.55,1.74,GR,'B','3040 가족형 보호자','노견을 위한 맞춤형 선택',[['23.5%','반려 영수증 중 40대 (1만 건당 20.4건)'],['52.2%','신규 회원 중 30대. 회원 매출은 8.7%']],'내부 영수증 (상원) · 회원 코호트 (팀 집계)');
 // 연결선
 const ln=(x1,y1,x2)=>{s.addShape(p.ShapeType.line,{x:Math.min(x1,x2),y:y1,w:Math.abs(x2-x1),h:0,line:{color:K,width:0.75,dashType:'dash'}}); C(s,x1-0.05,y1-0.05,0.1,K);};
 ln(px+170*k,py+60*k,4.75); ln(px+768*k,py+215*k,9.15); ln(px+563*k,py+470*k,9.15);
 T(s,'40대 이상이 연령 확인 반려 영수증의 92.1%',{x:px-0.4,y:5.58,w:pw+0.8,h:0.26,fontSize:10,bold:true,align:'center'});
 T(s,'출처: 내부 영수증 2,711건, 직영 71곳 (상원). 사진은 설명용',{x:px-0.4,y:5.84,w:pw+0.8,h:0.2,fontSize:7,color:'D62828',align:'center'});}
sowhat(s,[{text:'핵심은 '},hl('매장 단골 50대'),{text:', 3040은 같은 매장에서, 2030은 '},hl('SNS · 펫페어'),{text:'에서 만난다'}]);

// ===== 9쪽 SWOT
s=base(1,'2.3','SWOT: 단골이라는 강점으로, 자라는 원물 토핑 시장에 들어간다',[{text:' '}],null);
{const W2=5.68,x1=1.3,x2=7.12,y1=1.8,h1=2.1,y2=4.0,h2=2.1,FA='A39F94';
 const quad=(x,y,hh,tag,c,lines,off,kw,src)=>{off=off||0; RR(s,x,y,W2,hh,W,0.22); RR(s,x+0.18+off,y+0.15,1.15,0.34,c,0.17); T(s,tag,{x:x+0.18+off,y:y+0.15,w:1.15,h:0.34,fontSize:11.5,bold:true,align:'center'});
  T(s,kw,{x:x+1.45+off,y:y+0.15,w:W2-1.6-off,h:0.34,fontSize:9.5,color:FA});
  lines.forEach((l,i)=>T(s,(l.startsWith('  ')?'':'· ')+l,{x:x+0.22+off,y:y+0.58+i*0.265,w:W2-0.4-off,h:0.26,fontSize:10.3}));
  T(s,'출처: '+src,{x:x+0.22+off,y:y+hh-0.3,w:W2-0.4-off,h:0.22,fontSize:7.5,color:'D62828'});};
 quad(x1,y1,h1,'S 강점',GR,['단골이 장을 보며 함께 담는 상품이다','할인 없이도 정가 가까이 팔렸다','단일 원료 간식은 산 사람이 다시 샀다','들여놓은 만큼 팔려 폐기가 없었다'],0,'#단골  #정가  #재구매  #재고','1절 내부 분석 (상원)');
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
 T(s,'출처: 공식몰 조회(5kg 노령 소형견 가정) · 스마트투데이, 뉴스스페이스 2025-06 · KB 2025 · 박람회 부스 분석 (승우 v3)',{x:x1+0.22,y:y2+h2-0.3,w:5.3,h:0.22,fontSize:7.5,color:'D62828'});
 quad(x2,y2,h2,'T 위협',BE,['시니어 사료: 풀무원 아미오 · 대상 닥터뉴토 · 굽네','화식: 듀먼 · 치즈썬 / 사료·간식 전반: 하림펫푸드',"2028.9 반려동물 사료 표시 기준 시행: 토핑은 '반려동물기타사료'로 표시,","  원료명을 내세우면 함량 공개, '유기'는 인증, '사람이 먹을 수 있는'은 요건 충족"],0.85,'#다른 자리의 경쟁사  #표시 기준','경쟁 제품 조사 2026-11-29 (상원) · 농식품부 「사료 등의 기준 및 규격」 개정 (2025-09-03 공포)');
 C(s,6.4-0.03,3.17,1.56,BG); C(s,6.47,3.27,1.36,HL);
 T(s,'원물\n토핑',{x:6.47,y:3.27,w:1.36,h:1.36,fontSize:19,bold:true,align:'center'});}
sowhat(s,[{text:'초록마을에서 장을 보는 보호자에게, 초록반려는 '},hl('늘 먹던 사료 위에 얹는 원물 한 가지')]);
}
// 11 (5.1)
{
s=base(2,'3.1','원물 토핑: 사료를 바꾸지 않고, 한 가지를 더한다',[{text:'한 가지 원물만을 살려 하루치씩 소분해, 먹던 사료 위에 매일 얹어 주는 보조 먹거리. '},{text:'우리 팀이 정의한 상품 유형이다.',options:{color:G}}],'농식품부 「사료 등의 기준 및 규격」 개정 (2025-09-03 공포, 2028-09 시행) · 국립축산과학원 영양표준 (2024) · 데일리벳 2025-09-04. ○△✗ 판정은 팀 분석. 가운데는 AI 개념 이미지');
{// 왼쪽: 세 근거로 거른 표
 const lx=1.3,lw=3.85,RED='D62828',mx=lx+1.72;
 T(s,'어떻게 골랐나 · 세 근거로 거른다',{x:lx,y:2.03,w:lw,h:0.24,fontSize:11,color:G});
 [['근거 1','규제','새 기준을 입증하지 않아도 되는가'],['근거 2','강점','초록마을의 원물과 인증으로 말할 수 있는가'],['근거 3','습관','먹던 사료를 그대로 두고 살 수 있는가']].forEach((g,i)=>{const y=2.33+i*0.23;
  RR(s,lx,y,0.62,0.2,K,0.1); T(s,g[0],{x:lx,y,w:0.62,h:0.2,fontSize:8,bold:true,color:W,align:'center'});
  T(s,g[1],{x:lx+0.68,y,w:0.4,h:0.2,fontSize:8.5,bold:true}); T(s,g[2],{x:lx+1.08,y,w:lw-1.08,h:0.2,fontSize:8.5});});
 const hy=3.07; ['근거 1','근거 2','근거 3'].forEach((t,i)=>T(s,t,{x:mx+i*0.52,y:hy,w:0.5,h:0.2,fontSize:7.8,bold:true,color:G,align:'center'}));
 s.addShape(p.ShapeType.line,{x:lx,y:hy+0.22,w:lw,h:0,line:{color:K,width:0.75}});
 [['사료','주식 · 건식',['✗','–','–'],"'완전사료'는 영양표준 38종을 입증해야 한다 (2028.9 시행)"],
  ['처방식','질환 관리용',['○','✗','–'],'질병명 · 치료 효과 표현과 수의사 추천 광고가 금지된다'],
  ['화식','사료를 대체',['△','○','✗'],'먹던 사료를 끊고 식단을 통째로 바꿔야 한다'],
  ['원물 토핑','사료 위에 얹기',['○','○','○'],"'기타사료' 표시 · 초록베베 원물 그대로 · 사료는 그대로",1]].forEach((r,k)=>{const y=hy+0.3+k*0.67,top=r[4];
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
  T(s,d1,{x:tx,y:y+0.46,w:3.65,h:0.25,fontSize:10.5}); T(s,d2,{x:tx,y:y+0.71,w:3.65,h:0.25,fontSize:10.5,bold:n===3});
  T(s,'근거: '+ev,{x:tx,y:y+0.97,w:3.65,h:0.22,fontSize:9,color:G});};
 cond(2.5,PX(0.33),PY(0.33),1,'한 가지 원물 100%','섞지 않고 양념하지 않은 원재료 하나','1호 원물은 무항생제 닭가슴살·닭안심','반려 장바구니의 신호는 닭가슴살·닭안심 2.14배');
 cond(3.75,PX(0.60),PY(0.47),2,'하루치 소분','15g 큐브 한 알이 하루치, 7알이 한 주','급속 냉동. 꺼내서 사료 위에 얹기만 한다',"블로그 제목 명사 1위 '급여' 73회");
 cond(5.0,PX(0.90),PY(0.80),3,'휴먼그레이드','사람이 먹는 초록베베 원물 그대로',"→ 나중에 '먹어도 되나요' 바코드로 확장",'2028년부터 휴먼그레이드 표시는 입증 의무');}
sowhat(s,[{text:'규제에 걸리지 않고, 가진 원물로, 먹던 사료 위에. '},hl('가장 좋은 선택은 원물 토핑'),{text:'이다'}]);
}
// ===== 3.2
s=base(2,'3.2','초록반려는 초록베베의 연장선이다',[{text:'초록베베가 쌓아 온 '},hl('원물 기준과 신뢰'),{text:'를 반려견으로 잇는다. 초록베베는 이미 무항생제·유기농 원물을 큐브로 소분해 냉동으로 판다.'}],'초록마을 온라인몰 초록베베 실조회 (2026-11-29) · 초록반려 상품 기획안 (승우). 이미지는 AI로 만든 컨셉 시안, 가격은 안');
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
s=base(2,'3.3','상품군 예시: 고기 · 채소 · 믹스 · 상온 간식, 다섯 가지',[{text:'초록베베가 이미 파는 무항생제·유기농 원물을 반려견용으로 다시 묶는다. '},hl('가격은 같은 계산식'),{text:'으로 정했다.'}],null);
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
 SRCR(1.3,7.05,10.6,'초록반려 상품 기획·홍보 방안 v6 추가 1 (승우): 초록베베 판매가 환산 · 축산물품질평가원, aT 1년 원물가 · DART 2025 펫푸드 ODM 공시. 이미지는 AI 컨셉 시안, 가격은 안');}
sowhat(s,[{text:'다섯 가지를 한꺼번에 내지 않는다. 닭안심으로 시작해 '},hl('판매 데이터를 보며 단계별로'),{text:' 넓힌다'}]);
}
{
s=base(2,'3.4','가격: g당으로 싸우지 않고, 정가는 지키고 할인은 짧게',[{text:'g당 가격은 반려견 전용 큐브보다 비싸다. 그래서 '},hl('하루 1,000원대'),{text:'로 말하고, 할인은 6주 중 2주만 한다.'}],null);
{const SRC=(x,y,w,t)=>T(s,'출처: '+t,{x,y,w,h:0.34,fontSize:8.3,color:'D62828',valign:'top'});
 // ① 어디에 있나
 RR(s,1.3,2.12,3.75,3.98,W,0.2); RR(s,1.44,2.24,0.34,0.3,GR,0.15); T(s,'1',{x:1.44,y:2.24,w:0.34,h:0.3,fontSize:11,bold:true,align:'center'});
 T(s,'우리 가격은 어디에 있나',{x:1.86,y:2.22,w:3.1,h:0.34,fontSize:13,bold:true});
 T(s,'g당 가격 (냉동 닭 원물)',{x:1.48,y:2.64,w:3.4,h:0.22,fontSize:9.5,color:G});
 const k=2.0/85;
 [['하림펫푸드 더리얼 냉동 화식',38,38,BE],['큐브데이 닭 안심살 큐브 토핑',40,40,BE],['초록베베 닭고기 다짐육',49,49,LGR],['초록베베 닭안심 다짐육',58,58,LGR],['초록반려 주간 토핑 팩 (안)',66,85,GR,1]].forEach((a,i)=>{const yy=2.9+i*0.44;
  T(s,a[0],{x:1.48,y:yy,w:3.4,h:0.2,fontSize:9,bold:!!a[4]});
  if(a[2]>a[1]) RR(s,1.48,yy+0.2,a[2]*k,0.18,LGR,0.04);
  s.addShape(p.ShapeType.rect,{x:1.48,y:yy+0.2,w:a[1]*k,h:0.18,fill:{color:a[3]},line:{color:a[3]}});
  T(s,a[4]?[hl('약 66~85원')]:'약 '+a[1]+'원',{x:1.48+a[2]*k+0.08,y:yy+0.16,w:1.3,h:0.26,fontSize:a[4]?11:9.5,bold:true,color:a[4]?K:G});});
 T(s,[{text:'전용 큐브보다 1.6~2.1배 비싸다 → ',options:{}},{text:'하루 약 990원',options:{bold:true}},{text:'으로 말한다 (주간 팩 6,900원 ÷ 7일)'}],{x:1.48,y:5.14,w:3.45,h:0.44,fontSize:9.8,valign:'top'});
 SRC(1.48,5.66,3.45,'초록반려 상품 기획·홍보 방안 v3 (승우), 각 사 판매가 조회');
 // ② 과거 판매 자료
 RR(s,5.2,2.12,3.75,3.98,W,0.2); RR(s,5.34,2.24,0.34,0.3,GR,0.15); T(s,'2',{x:5.34,y:2.24,w:0.34,h:0.3,fontSize:11,bold:true,align:'center'});
 T(s,'할인은 15~25%에서 이익이 가장 크다',{x:5.76,y:2.22,w:3.15,h:0.34,fontSize:12,bold:true});
 T(s,'할인율별 이익 배수 (평소 주 = 1)',{x:5.38,y:2.64,w:3.4,h:0.22,fontSize:9.5,color:G});
 const b=4.42;
 [['5~15%',2.00,BE],['15~25%',2.06,GR,1],['25~35%',2.00,BE],['35% 이상',1.45,BE]].forEach((a,i)=>{const x=5.5+i*0.84,hh=a[1]*0.6;
  s.addShape(p.ShapeType.round2SameRect,{x,y:b-hh,w:0.66,h:hh,fill:{color:a[2]},line:{color:a[2]}});
  T(s,a[3]?[hl(a[1].toFixed(2))]:a[1].toFixed(2),{x:x-0.1,y:b-hh-0.28,w:0.86,h:0.26,fontSize:a[3]?13:10.5,bold:true,color:a[3]?K:G,align:'center'});
  T(s,a[0],{x:x-0.12,y:b+0.03,w:0.9,h:0.22,fontSize:9,color:G,align:'center'});});
 ['· 2주 행사 주 판매 = 평소의 2.9배, 끝난 뒤 반동 없음 (1.04배)','· 정가 +10% → 판매 +1% (−2~+5%, 영향 없음)','· 행사 할인 10%p 더 → 판매 +24%'].forEach((t,i)=>T(s,t,{x:5.38,y:4.74+i*0.26,w:3.45,h:0.25,fontSize:9.3}));
 SRC(5.38,5.6,3.45,'직영 영수증 2023.11~2025.6 상품 × 주 패널, 2주 행사 15,102건, 정가 인상 367건. 인과 추정(DML). 이익은 원가 = 정가 × 52.5% 가정 (성훈, 백지 PPT 21~23쪽)');
 // ③ 원칙
 RR(s,9.1,2.12,3.7,3.98,LGR,0.2); RR(s,9.24,2.24,0.34,0.3,GR,0.15); T(s,'3',{x:9.24,y:2.24,w:0.34,h:0.3,fontSize:11,bold:true,align:'center'});
 T(s,'초록반려 가격 원칙',{x:9.66,y:2.22,w:3.0,h:0.34,fontSize:13,bold:true});
 [['상시 할인 없이 정가를 지킨다','과거 반려 간식도 할인 7%로 1만 원 아래 2종이 판매 1·2위'],['6주 중 2주만 20% 행사','상한 25%. 시뮬레이션 이익(지금 = 100): 정가 +15%와 2주 행사 150'],['신규 고객은 첫 주 체험팩 1회','상시 할인 대신 한 번의 체험으로 연다'],['파일럿에서 두 가격을 시험','주간 팩 6,900원과 4,900원. 행사 주 판매가 평소의 1.6배를 넘으면 행사 유지']].forEach((a,i)=>{const yy=2.68+i*0.72;
  RR(s,9.24,yy,3.42,0.64,W,0.14); T(s,a[0],{x:9.36,y:yy+0.03,w:3.2,h:0.28,fontSize:11,bold:true}); T(s,a[1],{x:9.36,y:yy+0.3,w:3.22,h:0.32,fontSize:8.5,color:G,valign:'top'});});
 SRC(9.3,5.6,3.4,'백지 PPT 21쪽 (성훈·혜민) · 초록반려 상품 기획안 (승우). 가격은 안이고 파일럿으로 확정');}
sowhat(s,[{text:'상시 할인 없이 정가를 지키고, '},hl('6주 중 2주만 20% 행사'),{text:'. 최종 가격은 파일럿에서 정한다'}]);
T(s,'원물값 참고: aT 도매가(2026-11-27) 닭고기 kg당 2,624원 → 주간 팩 105g 원물값 약 276원. 가공·포장·물류비는 별도',{x:1.3,y:7.08,w:10.6,h:0.3,fontSize:9.5,color:G});
}
{
s=base(2,'3.5','진열: 생활용품·견과 옆에 두고, 묶음과 쿠폰으로 잇는다',[{text:'매대만 놓아서는 아무 일도 없었다. 반려 손님이 '},hl('실제로 지나가는 자리'),{text:'에 두고 다음 구매를 이어야 한다.'}],'직영 영수증 2025.1~8 장바구니 분석 · 매대 설치 전후 비교 2024.5~8 / 2024.9~12 / 2025.1~4 (성훈, 백지 PPT 27쪽). 매장 배치도가 없어 그림은 개념도');
{// 왼쪽: 왜
 const lx=1.3,lw=3.0;
 T(s,'왜 이 자리인가',{x:lx,y:2.05,w:lw,h:0.26,fontSize:11,color:G});
 [['문제','매대만 놓아서는 효과가 없었다','상·중·하 매장 모두 설치 뒤 하루 영수증 −8~−9%. 설치 전에도 같은 모양',BE,'−8~−9%','매대 설치 전후 비교 2024.5~2025.4 (성훈, 백지 PPT 27쪽)'],
  ['근거','반려 손님은 사 두는 상품과 같이 산다','반려 장바구니의 생활용품·견과 묶음 1.76배 (1위). 신선 묶음은 0.85배',LGR,'1.76배','직영 영수증 2025.1~8 장바구니 분석 (성훈, 백지 PPT 27쪽)'],
  ['결론','상온 매대, 사 두는 상품 동선에 둔다','반려 영수증의 59%가 이미 상온 상품과 함께 담겼다',HL,'59%','직영 영수증 2025.1~8, 반려 영수증 3,345건 (백지 PPT 12쪽)']].forEach((a,i)=>{const yy=2.38+i*1.25;
  RR(s,lx,yy,lw,1.15,W,0.18); RR(s,lx+0.12,yy+0.12,0.7,0.28,a[3],0.14); T(s,a[0],{x:lx+0.12,y:yy+0.12,w:0.7,h:0.28,fontSize:9.5,bold:true,align:'center'});
  T(s,i===2?[hl(a[4])]:a[4],{x:lx+0.9,y:yy+0.08,w:lw-1.02,h:0.36,fontSize:16,bold:true,align:'right'});
  T(s,a[1],{x:lx+0.14,y:yy+0.44,w:lw-0.28,h:0.26,fontSize:10.5,bold:true}); T(s,a[2],{x:lx+0.14,y:yy+0.68,w:lw-0.28,h:0.3,fontSize:8.3,color:G,valign:'top'}); T(s,'출처: '+a[5],{x:lx+0.14,y:yy+0.97,w:lw-0.28,h:0.16,fontSize:6.8,color:'D62828'});
  if(i<2) s.addShape(p.ShapeType.downArrow,{x:lx+lw/2-0.11,y:yy+1.14,w:0.22,h:0.13,fill:{color:GR},line:{color:GR}});});
 // 가운데: 그림
 const gw=5.15,gh=gw*640/900,gx=4.5,gy=2.22;
 s.addImage({path:'art/shelf.svg',x:gx,y:gy,w:gw,h:gh});
 T(s,'그림 8. 진열 개념도 (상온 매대)',{x:gx,y:2.0,w:gw,h:0.24,fontSize:10.5,color:G,align:'center'});
 const tag=(x,y,w,t,c)=>{RR(s,x,y,w,0.26,c||K,0.13); T(s,t,{x,y,w,h:0.26,fontSize:8.8,bold:true,align:'center',color:c?K:W});};
 tag(gx+1.82,gy+0.62,1.4,'원물 토핑 · 상온 간식'); tag(gx+1.82,gy+2.0,1.4,'묶음가 진열',HL); tag(gx+1.82,gy+1.32,1.4,"POP · 급여량표",W);
 T(s,"냉장 닭가슴살 매대에는 '먹어도 되나요' 카드만 둔다 (보조): 닭가슴살·닭안심 2.14배",{x:gx,y:gy+gh+0.0,w:gw,h:0.22,fontSize:9.5,color:G,align:'center'}); T(s,'출처: 직영 영수증 2025.1~8, 연령대·담은 상품 수가 같은 일반 영수증 대비 (백지 PPT 12쪽). 그림은 개념도',{x:gx,y:gy+gh+0.2,w:gw,h:0.16,fontSize:6.8,color:'D62828',align:'center'});
 // 오른쪽: 연결 장치
 const rx=9.85,rw=2.95;
 T(s,'다음 구매를 잇는 연결 장치',{x:rx,y:2.05,w:rw,h:0.26,fontSize:11,color:G});
 [['묶음가','반려 간식 + 생활용품','반려 영수증 59%가 이미 상온 상품과 함께','59%','직영 영수증 2025.1~8, 반려 영수증 3,345건'],['상온 쿠폰',"'반려만' 산 영수증에 다음 방문 쿠폰",'반려만 사 간 손님','26%','직영 영수증 2025.1~8 (소분류 46개 중 3위)'],['정기배송 묶기','온라인 정기배송에 생수·세제','온라인에서 반려만 주문','5%','온라인 주문 영수증 2025.1~8 (백지 PPT 27쪽)']].forEach((a,i)=>{const yy=2.38+i*1.25;
  RR(s,rx,yy,rw,1.15,i===0?LGR:W,0.18); C(s,rx+0.14,yy+0.14,0.38,GR); T(s,String(i+1),{x:rx+0.14,y:yy+0.14,w:0.38,h:0.38,fontSize:12,bold:true,align:'center',fontFace:FT});
  T(s,a[0],{x:rx+0.62,y:yy+0.14,w:1.4,h:0.38,fontSize:13,bold:true}); T(s,a[3],{x:rx+1.9,y:yy+0.12,w:rw-2.04,h:0.4,fontSize:16,bold:true,align:'right'});
  T(s,a[1],{x:rx+0.16,y:yy+0.58,w:rw-0.3,h:0.26,fontSize:10}); T(s,a[2],{x:rx+0.16,y:yy+0.8,w:rw-0.3,h:0.2,fontSize:8.6,color:G}); T(s,'출처: '+a[4],{x:rx+0.16,y:yy+0.97,w:rw-0.3,h:0.16,fontSize:6.8,color:'D62828'});});}
sowhat(s,[{text:'파일럿 6곳에 적용하고, 매장 매출이 아니라 '},hl("'반려만' 비중과 상온 매출"),{text:'로 잰다'}]);
}
// 16 (6.1)
{
s=base(3,'4.1',"마케팅 포인트는 휴먼그레이드: '먹어도 되나요'로 말한다",[{text:'조건 3 휴먼그레이드를 보호자의 말로 바꾼다. 보호자는 등급이 아니라 '},hl('급여 방법과 안심'),{text:'을 검색한다.'}],null);
{const SRC=(x,y,w,t)=>T(s,'출처: '+t,{x,y,w,h:0.3,fontSize:7.5,color:'D62828',valign:'top'});
 // 왼쪽: 왜
 const lx=1.3,lw=3.35;
 T(s,'왜 이렇게 표시하나',{x:lx,y:2.05,w:lw,h:0.26,fontSize:11,color:G});
 [['3개 / 917개','보호자는 인증어로 검색하지 않는다','검색어 917개 중 인증어(유기농·무항생제)는 3개','네이버·다음·유튜브 자동완성 917개 (2026-11 자체 수집)'],
  ['급여 73회','궁금한 것은 줘도 되는지, 얼마나 주는지','블로그 제목 상위 명사: 급여 73, 주의 26, 거부 13','네이버 블로그 제목 분석 (2026-11 자체 수집)'],
  ['2028년','휴먼그레이드 표시는 입증해야 쓸 수 있다','사람이 먹는 초록베베 원물이 그 근거가 된다','사료 표시 기준 (2028년 시행), 백지 PPT 8쪽']].forEach((a,i)=>{const yy=2.38+i*1.25;
  RR(s,lx,yy,lw,1.15,W,0.18); T(s,i===0?[hl(a[0])]:a[0],{x:lx+0.16,y:yy+0.08,w:lw-0.3,h:0.4,fontSize:17,bold:true});
  T(s,a[1],{x:lx+0.16,y:yy+0.48,w:lw-0.3,h:0.24,fontSize:10.5,bold:true}); T(s,a[2],{x:lx+0.16,y:yy+0.71,w:lw-0.3,h:0.22,fontSize:8.8,color:G});
  SRC(lx+0.16,yy+0.94,lw-0.3,a[3]);});
 s.addShape(p.ShapeType.rightArrow,{x:4.75,y:3.95,w:0.36,h:0.36,fill:{color:GR},line:{color:GR}});
 // 방법 1, 2
 [["방법 1","기존 초록마을 상품에\n'먹어도 되나요' 스티커",'발바닥(paw) 표식과 함께 붙인다',['대상: 반려견에게 줘도 되는 사람용 원물 (닭가슴살·고구마 등)','위치: 포장 앞면, 냉장·신선 매대','역할: 매장 어디서나 초록반려를 만나게 한다'],'[스티커 이미지 자리]',W],
  ["방법 2","초록반려 상품에\n휴먼그레이드 카드 동봉",'원물별 한 장씩 넣는다',["앞면: 원료 캐릭터와 '먹어도 되나요? → 네!'",'뒷면: 체중별 하루 양, 주의점, 다음 구매 쿠폰 QR','역할: 4장을 모으는 재구매 장치'],'[카드 앞·뒷면 이미지 자리]',LGR]].forEach((a,i)=>{const x=5.25+i*3.85,w=3.7;
  RR(s,x,2.12,w,3.98,a[5],0.22); RR(s,x+0.16,2.26,0.9,0.32,HL,0.16); T(s,a[0],{x:x+0.16,y:2.26,w:0.9,h:0.32,fontSize:11,bold:true,align:'center'});
  T(s,a[1],{x:x+0.18,y:2.66,w:w-0.36,h:0.62,fontSize:14.5,bold:true,valign:'top'});
  T(s,a[2],{x:x+0.18,y:3.28,w:w-0.36,h:0.24,fontSize:10,color:G});
  {const D=i?[1527,464]:[1474,529]; let iw=w-0.56,ih=iw*D[1]/D[0]; iw=w-0.36; ih=iw*D[1]/D[0]; if(ih>1.3){ih=1.3;iw=ih*D[0]/D[1];} s.addImage({path:'art/'+(i?'cards':'sticker')+'.png',x:x+w/2-iw/2,y:3.6+0.65-ih/2,w:iw,h:ih});}
  a[3].forEach((t,k)=>T(s,'· '+t,{x:x+0.18,y:5.0+k*0.27,w:w-0.32,h:0.26,fontSize:9.3}));
  SRC(x+0.18,5.83,w-0.36,i?'초록반려 상품 기획안 (승우), 카드 시안':'백지 PPT 27쪽 (냉장 닭가슴살 매대 카드), 장바구니 2.14배');});}
sowhat(s,[{text:'휴먼그레이드와 인증은 '},hl('신뢰의 근거'),{text:"로 두고, 말은 '먹어도 되나요'로 한다"}]);
T(s,'효능 표현과 수의사 추천 표현은 쓰지 않는다 (사료관리법 · 수의사법)',{x:1.3,y:7.08,w:10.6,h:0.3,fontSize:9.5,color:G});
}
// 17 (6.2)
// ===== 4.2 IMC
s=base(3,'4.2','IMC: 광고비 대신 매장 · 동네 · 병원으로 알린다',[{text:'돈을 쓰는 광고는 '},hl('파일럿 매장 반경'),{text:"에만 쓴다. 모든 접점은 '먹어도 되나요' 한 문장으로 잇는다."}],null);
{// 여정
 T(s,'그림 9. 고객 여정과 접점',{x:1.3,y:2.02,w:5,h:0.26,fontSize:11,color:G});
 s.addShape(p.ShapeType.line,{x:1.9,y:2.82,w:10.3,h:0,line:{color:K,width:0.75}});
 [['인지','당근 · 밴드\n병원 대기실 카드'],['고려','네이버 검색\n카드 뒷면'],['구매','생활용품 · 견과 옆 진열\n교환권'],['재구매','영수증 쿠폰\n앱 푸시'],['추천','산책 모임\n친구 체험팩']].forEach((a,i)=>{const x=1.3+i*2.3,w=2.3;
  C(s,x+w/2-0.48,2.34,0.96,i===2?GR:LGR); T(s,a[0],{x:x+w/2-0.48,y:2.34,w:0.96,h:0.96,fontSize:14,bold:true,align:'center'});
  T(s,a[1],{x,y:3.36,w,h:0.56,fontSize:10.5,align:'center',valign:'top'});});
 // POES
 T(s,'표 5. 채널별로 무엇을, 왜',{x:1.3,y:4.02,w:5,h:0.26,fontSize:11,color:G});
 const cols=[1.2,4.35,2.6,1.45]; let hx=1.3;
 RR(s,1.3,4.3,9.6,0.26,GR,0.08); ['구분','채널','무엇을','목표'].forEach((h,i)=>{T(s,h,{x:hx+0.1,y:4.3,w:cols[i]-0.1,h:0.26,fontSize:9.5,bold:true}); hx+=cols[i];});
 [['Paid','당근 지역 광고(매장 반경), 네이버 검색 광고','매장 체험팩 쿠폰','매장 방문'],['Earned','강사모 노견 체험단 30명, 산책 모임 후기','기호도 · 거부율 후기','신뢰'],['Shared',"당근 비즈프로필, 밴드, '먹어도 되나요' 카드",'공유하기 쉬운 정보','확산'],['Owned','매장 POP, 앱 푸시, 영수증 쿠폰, 병원 카드','급여량표 · 교차 진열','구매 · 재구매']].forEach((r,i)=>{const yy=4.58+i*0.3; let x=1.3;
  r.forEach((t,k)=>{T(s,t,{x:x+0.1,y:yy,w:cols[k]-0.12,h:0.3,fontSize:9.8,bold:k===0||k===3}); x+=cols[k];});
  if(i<3) s.addShape(p.ShapeType.line,{x:1.3,y:yy+0.3,w:9.6,h:0,line:{color:LN,width:0.75}});});
 SRCR(1.3,5.84,9.6,'백지 PPT 28쪽 IMC 설계안 (혜민). 채널 구성은 계획안');
 RR(s,11.05,4.3,1.75,1.5,HL,0.2); T(s,'한 문장',{x:11.05,y:4.38,w:1.75,h:0.26,fontSize:10,align:'center'});
 T(s,'먹어도\n되나요?',{x:11.05,y:4.66,w:1.75,h:0.75,fontSize:17,bold:true,align:'center'}); T(s,'카드 원물 6종',{x:11.05,y:5.44,w:1.75,h:0.26,fontSize:9.5,align:'center'});}
sowhat(s,[{text:'유료 광고는 '},hl('파일럿 매장 반경'),{text:'에만 쓰고, 나머지는 진열 · 동네 모임 · 체험단으로 채운다'}]);

// ===== 4.3 동네 커뮤니티
s=base(3,'4.3','동네 커뮤니티: 보호자가 이미 있는 모임에 들어간다',[{text:'새 커뮤니티를 만들지 않는다. 채널마다 '},hl('쿠폰 코드'),{text:'를 달아 어디서 온 손님인지 센다.'}],null);
{[['동물병원 12곳','파일럿 매장 인근 병원 대기실',["'먹어도 되나요?' 카드 비치",'매장 체험팩 교환권','병원 → 매장 한 방향으로만 안내'],'카드 인쇄비 (예산 내)','병원별 쿠폰 코드','정보 경로 1위 동물병원 39.7%','데일리벳 (백지 PPT 15쪽)',GR],
  ['당근 · 밴드 산책 모임','매장 반경의 동네 산책 모임',['시식팩 제공','매장 교환 쿠폰','당근 비즈프로필 운영'],'시식팩 원가 (예산 내)','모임별 쿠폰 회수율','당근 지역광고 도달 76,675건 (타 행사 사례)','2025 메가주 일산 공식 결과보고서',LGR],
  ['강사모 체험단 30명','반려견 · 노령견 보호자',['2주 체험팩 제공','기호도 · 거부율 확인','실사용 후기 확보'],'제품 + 배송비 60만 원','기호도 · 거부율 후기 수','현장 쿠폰 실사용률 57.1% (타 행사 사례)','2025 메가주 일산 공식 결과보고서',LGR]].forEach((a,i)=>{const x=1.3+i*3.88,w=3.74;
  RR(s,x,2.12,w,3.98,W,0.22); C(s,x+0.16,2.26,0.46,a[7]); T(s,String(i+1),{x:x+0.16,y:2.26,w:0.46,h:0.46,fontSize:14,bold:true,align:'center',fontFace:FT});
  T(s,a[0],{x:x+0.74,y:2.24,w:w-0.9,h:0.5,fontSize:15.5,bold:true}); T(s,a[1],{x:x+0.18,y:2.8,w:w-0.36,h:0.26,fontSize:10,color:G});
  a[2].forEach((t,k)=>T(s,'· '+t,{x:x+0.18,y:3.12+k*0.29,w:w-0.36,h:0.28,fontSize:11}));
  s.addShape(p.ShapeType.line,{x:x+0.18,y:4.06,w:w-0.36,h:0,line:{color:LN,width:0.75}});
  T(s,'비용',{x:x+0.18,y:4.12,w:0.6,h:0.28,fontSize:9.5,color:G}); T(s,a[3],{x:x+0.8,y:4.12,w:w-0.98,h:0.28,fontSize:10.5,bold:true,align:'right'});
  T(s,'측정',{x:x+0.18,y:4.42,w:0.6,h:0.28,fontSize:9.5,color:G}); T(s,[hl(a[4],{bold:true})],{x:x+0.8,y:4.42,w:w-0.98,h:0.28,fontSize:10.5,align:'right'});
  RR(s,x+0.18,4.86,w-0.36,0.62,BG,0.14); T(s,[{text:'근거  ',options:{color:G}},{text:a[5],options:{bold:true}}],{x:x+0.3,y:4.86,w:w-0.6,h:0.62,fontSize:9.8});
  SRCR(x+0.18,5.56,w-0.36,a[6]);});}
sowhat(s,[{text:'새 모임을 만들지 않고, '},hl('채널별 쿠폰 코드'),{text:'로 어디서 온 손님인지 센다'}]);
T(s,'병원에는 수수료를 주지 않고 효능 표현을 쓰지 않는다 (수의사법 시행령 제20조의2 확인)',{x:1.3,y:7.08,w:10.6,h:0.3,fontSize:9.5,color:G});
// ===== 4.4 펫페어
s=base(3,'4.4','펫페어: 로컬 시식으로 먼저 확인하고, 협찬으로 넓힌다',[{text:'펫페어는 '},hl('2030 보호자'),{text:'를 만나는 자리다. 돈이 적게 드는 순서로 간다.'}],null);
{T(s,'그림 10. 세 가지 방식의 누적 손익 (만 원)',{x:1.3,y:2.02,w:6,h:0.26,fontSize:11,color:G});
 const z=4.28,k=0.0061;
 [['A-1 로컬','직영점 주말 시식 데이\n+ 당근·동물병원 쿠폰','30만 원','60명',[11.8,94.8,144.0],'1단계 · 즉시',GR,1],
  ['A-2 협찬','메가주·펫쇼 웰컴키트\n체험팩 500개 + 매장 교환권','106.3만 원','75명',[-79.2,-15.5,21.4],'2단계 · 확장',LGR],
  ['B 단독 부스','케이펫페어 단독 부스','250만 원','180명',[-150,0,95.7],'성과 후 검토',BE]].forEach((a,i)=>{const x=1.3+i*2.75,w=2.6,on=a[7];
  RR(s,x,2.32,w,3.78,W,0.2); RR(s,x+0.14,2.44,1.2,0.3,a[6],0.15); T(s,a[0],{x:x+0.14,y:2.44,w:1.2,h:0.3,fontSize:10.5,bold:true,align:'center'});
  T(s,a[5],{x:x+1.36,y:2.44,w:w-1.5,h:0.3,fontSize:9,color:G,align:'right'});
  T(s,a[1],{x:x+0.16,y:2.78,w:w-0.32,h:0.4,fontSize:9,valign:'top'});
  s.addShape(p.ShapeType.line,{x:x+0.2,y:z,w:w-0.4,h:0,line:{color:K,width:0.75}});
  a[4].forEach((v,j)=>{const bx=x+0.38+j*0.68,hh=Math.max(Math.abs(v)*k,0.02),neg=v<0;
   s.addShape(p.ShapeType.rect,{x:bx,y:neg?z:z-hh,w:0.46,h:hh,fill:{color:neg?BE:(on?GR:LGR)},line:{color:neg?BE:(on?GR:LGR)}});
   const lab=(i===2&&j===0)?'−150대':(i===2&&j===1)?'흑자 전환':(v>0?'+':'−')+Math.abs(v);
   T(s,(on&&j===2)?[hl(lab)]:lab,{x:bx-0.22,y:neg?(hh>0.3?z+hh-0.24:z+hh+0.02):z-hh-0.24,w:0.9,h:0.22,fontSize:(on&&j===2)?11:8.8,bold:true,color:neg?G:K,align:'center'});});
  ['1회차','6개월','12개월'].forEach((t,j)=>T(s,t,{x:x+0.38+j*0.68-0.12,y:5.28,w:0.7,h:0.2,fontSize:8,color:G,align:'center'}));
  s.addShape(p.ShapeType.line,{x:x+0.16,y:5.52,w:w-0.32,h:0,line:{color:LN,width:0.75}});
  T(s,[{text:'투입 ',options:{color:G}},{text:a[2],options:{bold:true}},{text:'   전환 단골 ',options:{color:G}},{text:a[3],options:{bold:true}}],{x:x+0.16,y:5.56,w:w-0.32,h:0.3,fontSize:9.5,align:'center'});});
 SRCR(1.3,6.12,8.1,'투트랙 손익 시뮬레이션 (전환율 15~20% 가정, 40~60대 실측 잔존율 연동), 백지 PPT 29쪽 (혜민·승우). 전환 단골과 손익은 모두 추정치');
 // 오른쪽
 RR(s,9.6,2.32,3.2,1.72,LGR,0.2); T(s,'왜 펫페어인가',{x:9.76,y:2.4,w:2.9,h:0.28,fontSize:10.5,bold:true});
 [['55.1%','참관객 중 20·30대'],['77.7%','일반 참관객의 반려동물이 강아지'],['34.0%','행사를 알게 된 경로 1위 SNS']].forEach((r,i)=>{T(s,r[0],{x:9.76,y:2.72+i*0.34,w:0.95,h:0.32,fontSize:13,bold:true}); T(s,r[1],{x:10.7,y:2.72+i*0.34,w:2.0,h:0.32,fontSize:9});});
 SRCR(9.76,3.76,2.95,'2026 케이펫페어 서울 결과보고서 (참관객 16,734명)');
 RR(s,9.6,4.14,3.2,1.96,W,0.2); T(s,'현장 QR 설문 (10문항)',{x:9.76,y:4.22,w:2.9,h:0.28,fontSize:10.5,bold:true});
 ['반려동물: 종, 연령, 체중, 알러지','식단·가격: 현재 사료·토핑, 월 지출, 선호 단백질, 주간 팩 적정가','매장 전환: 가까운 초록마을 매장 교환권 즉시 발급'].forEach((t,i)=>T(s,'· '+t,{x:9.76,y:4.54+i*0.44,w:2.95,h:0.42,fontSize:9,valign:'top'}));
 SRCR(9.76,5.84,2.95,'백지 PPT 29쪽 설문 설계안');}
sowhat(s,[{text:'먼저 '},hl('A-1 (30만 원, 1회차 흑자)'),{text:', 파일럿 통과 후 A-2로 확장한다'}]);

// ===== 5 검증과 예산
s=base(4,'5','검증과 예산: 작게 쓰고, 숫자로 판정한다',[{text:'비슷한 직영 매장을 '},hl('6곳씩 짝지어'),{text:' 출시 전후의 순증만 본다. 파일럿 예산은 500만 원 이내, 설비 투자 0원.'}],null);
{// 스텝
 [['후보 선별','상권 점수 상위\n직영 운영 매장'],['유사 매장 짝짓기','매출·객수·반려·냉동·베베\n5개 조건 균등화'],['파일럿 운영','시험 6곳 vs 대조 6곳\n12주 (6주 × 2회 행사)'],['출시 전후 비교','시험점 변화 − 대조점 변화\n순증 매출만 분리'],['최종 판정','월 11만 원 이상 확대\n5.5만 원 미만 중단 검토']].forEach((a,i)=>{const x=1.3+i*2.32,w=2.2,last=i===4;
  s.addShape(p.ShapeType.homePlate,{x,y:2.12,w,h:0.4,fill:{color:last?HL:(i===2?GR:LGR)},line:{color:last?HL:(i===2?GR:LGR)}});
  T(s,[{text:'STEP '+(i+1)+'  ',options:{fontSize:8.5}},{text:a[0],options:{bold:true}}],{x:x+0.12,y:2.12,w:w-0.3,h:0.4,fontSize:10.5});
  T(s,a[1],{x:x+0.06,y:2.56,w:w-0.1,h:0.44,fontSize:8.8,color:last?K:G,bold:last,valign:'top'});});
 SRCR(1.3,3.02,7,'직영 매장 판매 자료, 유사 매장 매칭 설계 (승우·상원, 백지 PPT 31쪽). 통계 세부는 부록 A2');
 // 판정 지표
 T(s,'표 6. 판정 지표와 사전 합의 기준',{x:1.3,y:3.3,w:5,h:0.24,fontSize:10.5,color:G});
 RR(s,1.3,3.56,6.9,0.24,GR,0.08); T(s,'지표',{x:1.4,y:3.56,w:1.5,h:0.24,fontSize:9,bold:true}); T(s,'기준',{x:2.95,y:3.56,w:2.9,h:0.24,fontSize:9,bold:true}); T(s,'근거',{x:5.85,y:3.56,w:2.3,h:0.24,fontSize:9,bold:true});
 [['매장당 반려 매출','월 11만 원 이상 확대 / 5.5만 원 미만 중단 검토','2025.4 공급 정상기 점당 월 11.8만 원',1],['상온 동반 구매',"'반려만' 비중(26%) 감소, 상온 매출 증가",'생활용품·견과 옆 진열과 상온 쿠폰'],['7일 내 재구매율','체험팩·주간 팩 구매자의 재방문 추적','주간 팩 15g × 7 = 7일 소비 주기'],['채널별 유입 효율','병원·당근·밴드·강사모 쿠폰 코드별 회수 건수','비용 효율이 높은 채널 선별'],['타깃 연령 · 반려종','구매자 연령대, 강아지·고양이 구매 비율','50대 단골과 3040 확장 확인']].forEach((r,i)=>{const yy=3.82+i*0.36;
  if(r[3]) RR(s,1.3,yy,6.9,0.36,HL,0.06);
  T(s,r[0],{x:1.4,y:yy,w:1.5,h:0.36,fontSize:9.5,bold:true}); T(s,r[1],{x:2.95,y:yy,w:2.85,h:0.36,fontSize:8.6}); T(s,r[2],{x:5.85,y:yy,w:2.3,h:0.36,fontSize:8.3,color:r[3]?K:G});
  if(i<4) s.addShape(p.ShapeType.line,{x:1.3,y:yy+0.36,w:6.9,h:0,line:{color:LN,width:0.75}});});
 SRCR(1.3,5.66,6.9,'백지 PPT 31쪽. 매장 수(6 vs 6)가 작아 미세한 차이는 구분하기 어렵다. 순증 방향과 재구매 구조 확인에 집중');
 // 예산·기대효과
 RR(s,8.4,3.3,4.4,2.8,W,0.2);
 T(s,'단계별 기대효과 (가정)',{x:8.56,y:3.38,w:4,h:0.26,fontSize:10.5,bold:true});
 [['1단계 파일럿','직영 6개점 · 3개월','283만 원','약 99만 원',1],['2단계 직영 확대','직영 34개점 · 연간','6,422만 원','약 2,248만 원'],['3단계 가맹 확장','핵심 가맹 120개점 · 연간','2.27억 원','약 8,490만 원']].forEach((r,i)=>{const yy=3.7+i*0.56;
  RR(s,8.56,yy,4.08,0.5,r[4]?HL:BG,0.12); T(s,r[0],{x:8.68,y:yy+0.02,w:1.7,h:0.24,fontSize:10,bold:true}); T(s,r[1],{x:8.68,y:yy+0.25,w:1.9,h:0.2,fontSize:8.2,color:r[4]?K:G});
  T(s,[{text:'매출 ',options:{fontSize:8.2}},{text:r[2],options:{bold:true}}],{x:10.4,y:yy+0.02,w:2.15,h:0.24,fontSize:10.5,align:'right'}); T(s,'이익 '+r[3],{x:10.4,y:yy+0.25,w:2.15,h:0.2,fontSize:8.2,align:'right',color:r[4]?K:G});});
 T(s,[{text:'파일럿 예산 ',options:{}},{text:'500만 원 이내',options:{bold:true}},{text:' · 설비 투자 0원'}],{x:8.56,y:5.4,w:4.08,h:0.26,fontSize:10.5});
 SRCR(8.56,5.68,4.1,'과거 반려 8종 직영 실적(점당 월 9.9~13.1만 원) 하방선. 마진 35%, 증분 동반구매 +20%는 가정 (승우·혜민, 백지 PPT 32쪽)');}
sowhat(s,[{text:'판정은 '},hl('월 11만 원 / 5.5만 원'),{text:' 기준으로, 순증 매출과 7일 내 재구매율로 한다'}]);
T(s,'본사 확인 2건: ① 최종 OEM 매입 단가 실견적  ② 파일럿에서 동반 구매 실측',{x:1.3,y:7.08,w:10.6,h:0.3,fontSize:9.5,color:G});
p.writeFile({fileName:'초록반려_발표_19장.pptx'}).then(()=>console.log('ok',PG));
