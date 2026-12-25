/* ============================================================
   CONCEPCIÓN AND SAN PEDRO DE LA PAZ (Dec 22, 2026, Brandon: add Concepción, and San Pedro de la Paz with each
   neighbourhood as its own extensive area)
   Twelve large maps joined edge to edge, so the whole commune can be walked:

                                   Concepción
                                       |  (the bridge over the Biobío)
        Boca Sur  ------  Candelaria ------  San Pedro Histórico  -> Wallmapu (camino a Santa Juana)
            |                 |                   |
     San Pedro de la Costa - Huertos Familiares - Laguna Grande (Los Batros)
            |                 |                   |
        Michaihue ------  Idahue  ---------  Andalué
            \                 |
             `-------  Lomas Coloradas  -> Wallmapu (camino a Coronel)

   The river is to the north and east, the sea to the west; distances are shortened.  The Biotrén runs down the middle column and
   links Concepción, Juan Pablo II (Candelaria), Diagonal Biobío (Huertos Familiares) and Lomas Coloradas.
   One side quest crosses all of it: inviting the Mapuche of every neighbourhood to a trawün at the Laguna Grande.
   Every line of Mapudungun is a draft for review (docs/review_all.xlsx, tab 18); the wingka speak Chilean Spanish.
   ============================================================ */
PALS.waria={GL:'#b6b4ae',GM:'#8a8884'};PALS.asfalto={D1:'#7a7a7c',D2:'#8e8e90',D3:'#a2a2a2'};
/* what the ground is under a building: '&' grass, '¤' paving, '§' sand */
{const old=gtype;gtype=function(ch){return ch==='¤'?'=':ch==='§'?'.':old(ch)}}

/* ---------- pictures: the big buildings.  Each painter fills a canvas whose foot is the footprint's south edge ---------- */
const BBC={};
const bbDark=(hx,f)=>{const n=parseInt(hx.slice(1),16);return 'rgb('+[(n>>16),(n>>8)&255,n&255].map(v=>Math.max(0,Math.min(255,v*f))|0).join(',')+')'};
function bbWin(c,x,y,w,h,lit){R(c,x-1,y-1,w+2,h+2,'#2a2c34');R(c,x,y,w,h,lit?'#f0d890':'#6f97b8');R(c,x,y,w,1,lit?'#fff0c0':'#b4d4e8');if(w>4)R(c,x+(w>>1),y,1,h,'#2a2c34')}
function bbBox(c,x,y,w,h,col){R(c,x,y,w,h,'#1e1a1c');R(c,x+1,y+1,w-2,h-2,col);R(c,x+1,y+1,w-2,1,bbDark(col,1.14));R(c,x+w-3,y+2,2,h-3,bbDark(col,.82));R(c,x+1,y+h-4,w-2,3,bbDark(col,.7))}
const BBP={
 /* an apartment block: o.f floors, a flat roof with its water tank, balconies */
 depto(o){const cols=['#d9c7a4','#c98d6c','#a9bdc6','#cfd0c6','#b8c49a'],col=cols[(o.s||0)%cols.length],fl=o.f||4,w=o.w*16-2,h=fl*13+12,[cv,c]=mk(w+2,h+8);
  R(c,w-22,1,12,9,'#3a3c44');R(c,w-21,2,10,7,'#8c9098');bbBox(c,1,7,w,h,col);R(c,0,7,w+2,4,'#3a3a40');R(c,1,8,w,2,'#a4a29c');
  const n=Math.max(2,Math.floor((w-6)/14)),gap=(w-n*8)/(n+1),door=n>>1;
  for(let f=0;f<fl;f++){const y=14+f*13;R(c,2,y+10,w-2,1,bbDark(col,.8));for(let i=0;i<n;i++){const x=Math.round(1+gap+i*(8+gap));if(f===fl-1&&i===door)continue;
    bbWin(c,x,y,8,6,h2(o.x*7+i,o.y*5+f,41)<.18);if((i+f+(o.s||0))%3===0){R(c,x-2,y+6,12,4,'#4a4c54');for(let k=0;k<6;k++)R(c,x-1+k*2,y+7,1,3,'#c8ccd0')}}}
  const dx=Math.round(1+gap+door*(8+gap));R(c,dx-1,h-5,10,12,'#1e1a1c');R(c,dx,h-4,8,11,'#4a5a6a');R(c,dx+4,h-4,1,11,'#1e1a1c');R(c,dx-3,h-7,14,2,'#5a5c64');return cv},
 /* a big public building: o.col wall, o.roof roof, o.t a word on the front */
 publico(o){const w=o.w*16,h=o.h*16+14,[cv,c]=mk(w,h),col=o.col||'#d6d0be',rf=o.roof||'#5a6470';
  bbBox(c,1,10,w-2,h-10,col);R(c,0,6,w,8,'#1e1a1c');R(c,1,7,w-2,6,rf);R(c,1,7,w-2,1,bbDark(rf,1.3));for(let x=5;x<w-3;x+=5)R(c,x,8,1,5,bbDark(rf,.8));
  const m=w>>1;for(let x=8;x<w-12;x+=14){if(Math.abs(x+4-m)<14)continue;for(let y=20;y<h-12;y+=15)bbWin(c,x,y,8,8)}
  R(c,m-12,2,24,14,'#1e1a1c');R(c,m-11,3,22,12,bbDark(col,1.06));if(o.cross){R(c,m-1,4,2,9,'#6a4a2a');R(c,m-4,6,8,2,'#6a4a2a')}else if(o.flag){R(c,m-7,5,14,8,'#b83028');R(c,m-7,5,14,4,'#f4f4f0');R(c,m-7,5,5,4,'#2c4c9c');R(c,m-5,6,1,1,'#fff')}else{R(c,m-9,6,18,7,'#1e1a1c');R(c,m-8,7,16,5,'#f0ead8');R(c,m-6,8,12,1,'#8a3c2c');R(c,m-6,10,8,1,'#8a3c2c')}
  R(c,m-9,h-17,18,17,'#1e1a1c');R(c,m-8,h-16,16,16,'#5a3a22');R(c,m,h-16,1,16,'#2a1a10');R(c,m-10,h-2,20,2,'#a8a49c');for(const x of [m-13,m+11]){R(c,x,16,3,h-17,bbDark(col,1.12));R(c,x+2,16,1,h-17,bbDark(col,.7))}return cv},
 /* a church with its tower(s) */
 iglesia(o){const w=o.w*16,h=o.h*16+34,[cv,c]=mk(w,h),col=o.col||'#cfc4ac',m=w>>1,two=o.w>=5;
  bbBox(c,two?6:4,24,w-(two?12:8),h-24,col);for(let i=0;i<14;i++)R(c,m-2-i*(two?1.5:1.2),10+i,4+i*(two?3:2.4),1,i%4===3?'#4a2a24':'#7a3a30');
  const tw=(x)=>{bbBox(c,x,14,15,h-14,bbDark(col,1).startsWith('rgb')?col:col);for(let i=0;i<10;i++)R(c,x+7-i*.7,4+i,1+i*1.4,1,'#5a6470');R(c,x+7,0,1,5,'#2a2420');R(c,x+5,1,5,1,'#2a2420');R(c,x+5,20,5,9,'#1e1a1c');R(c,x+6,21,3,8,'#c8a048');bbWin(c,x+5,36,5,8)};
  if(two){tw(1);tw(w-16)}else{R(c,m,4,1,7,'#2a2420');R(c,m-2,6,5,1,'#2a2420')}
  ell(c,m,34,6,6,'#1e1a1c');ell(c,m,34,5,5,'#6f97b8');R(c,m-5,34,11,1,'#1e1a1c');R(c,m,29,1,11,'#1e1a1c');ell(c,m,34,2,2,'#d87848');
  R(c,m-7,h-20,14,20,'#1e1a1c');ell(c,m,h-19,7,5,'#1e1a1c');R(c,m-6,h-18,12,18,'#5a3a22');R(c,m,h-20,1,20,'#1e1a1c');R(c,m-9,h-2,18,2,'#a8a49c');return cv},
 /* the plaza's fountain: a wide basin and a column */
 pileta(o){const w=o.w*16,h=o.h*16+30,[cv,c]=mk(w,h),m=w/2,by=h-o.h*8;
  ell(c,m,by,w/2-1,o.h*8-1,'#1e1a1c');ell(c,m,by,w/2-2,o.h*8-2,'#c4beb0');ell(c,m,by-1,w/2-5,o.h*8-5,'#8c887c');ell(c,m,by,w/2-6,o.h*8-6,'#4068b8');for(let k=0;k<9;k++)R(c,m-14+k*4-(k%3),by-5+(k*5)%11,3,1,'#a8c8f8');
  R(c,m-5,by-14,10,16,'#1e1a1c');R(c,m-4,by-13,8,14,'#b8b09c');ell(c,m,by-13,11,3.5,'#1e1a1c');ell(c,m,by-14,10,2.6,'#c4beb0');ell(c,m,by-14,8,1.7,'#6890d8');
  R(c,m-3,by-34,6,20,'#1e1a1c');R(c,m-2,by-33,4,19,'#d0c8b4');R(c,m+1,by-33,1,19,'#988f7a');R(c,m-4,by-35,8,2,'#a89f8a');R(c,m-2,by-42,4,8,'#4a6a5a');R(c,m-1,by-45,2,3,'#5a7a6a');R(c,m+2,by-41,2,5,'#5a7a6a');
  for(const s of [-1,1])for(let k=0;k<7;k++)R(c,m+s*(8+k*1.3),by-13+k*k*.32,1,2,'#d8ecff');return cv},
 /* the university's arch: two piers, the path goes between them */
 arco(o){const w=o.w*16,h=o.h*16+36,[cv,c]=mk(w,h),col='#cbbf9f',p=32;
  bbBox(c,0,8,w,20,col);R(c,0,4,w,6,'#1e1a1c');R(c,1,5,w-2,4,'#e0d8c0');for(let x=8;x<w-6;x+=9){R(c,x,13,6,9,bbDark(col,.8));R(c,x+1,14,4,7,'#b89a68')}
  bbBox(c,0,26,p,h-26,col);bbBox(c,w-p,26,p,h-26,col);for(const x of [6,w-p+6]){R(c,x,34,20,h-46,bbDark(col,.86));R(c,x+8,38,4,h-54,'#a08858');R(c,x+6,36,8,4,'#b89a68')}
  for(let i=0;i<10;i++){const k=Math.round(10-Math.sqrt(100-i*i));R(c,p,26+0,i<1?1:0,0,'#000');R(c,p+0,26,Math.max(0,10-i-k*0),1,col)}R(c,p,26,w-p*2,3,bbDark(col,.6));return cv},
 /* the Campanil: a slender white tower with a clock on each face */
 campanil(o){const w=o.w*16,h=150,[cv,c]=mk(w,h),m=w>>1;
  R(c,m-13,h-9,26,9,'#1e1a1c');R(c,m-12,h-8,24,7,'#b8b4a8');R(c,m-12,h-8,24,1,'#dcd8cc');
  R(c,m-8,16,16,h-24,'#1e1a1c');R(c,m-7,17,14,h-26,'#e6e2d6');R(c,m+3,17,4,h-26,'#b4b0a6');R(c,m-7,17,2,h-26,'#f8f6ee');for(let y=44;y<h-20;y+=12){R(c,m-2,y,3,7,'#5a6472')}
  R(c,m-9,12,18,4,'#1e1a1c');R(c,m-8,13,16,2,'#d0ccc0');for(let i=0;i<9;i++)R(c,m-7+i*.8,12-i,14-i*1.6,1,i%3===2?'#7a2a22':'#a83c30');R(c,m,0,1,4,'#1e1a1c');
  ell(c,m,29,6,6,'#1e1a1c');ell(c,m,29,5,5,'#f8f4e4');R(c,m,25,1,5,'#1e1a1c');R(c,m,29,3,1,'#1e1a1c');return cv},
 /* a train standing on the north-south line: roofs from above, the cab at the south end */
 tren(o){const w=30,h=o.h*16+10,[cv,c]=mk(w,h);const n=o.n||2,L=Math.floor((h-10)/n);
  for(let k=0;k<n;k++){const y=k*L;R(c,2,y,26,L-3,'#1e1a1c');R(c,3,y+1,24,L-5,'#dfe3e6');R(c,3,y+1,3,L-5,'#2f6fa8');R(c,24,y+1,3,L-5,'#24578a');R(c,9,y+6,12,10,'#1e1a1c');R(c,10,y+7,10,8,'#9aa2aa');for(let q=0;q<4;q++)R(c,10,y+8+q*2,10,1,'#6a727a');for(let q=22;q<L-8;q+=9)R(c,8,q+y,14,1,'#b4bac0');if(k<n-1)R(c,8,y+L-3,14,3,'#3a3c44')}
  const y=h-16;R(c,2,y,26,15,'#1e1a1c');R(c,3,y+1,24,8,'#2a3848');R(c,4,y+2,10,4,'#7aa0c0');R(c,16,y+2,10,4,'#7aa0c0');R(c,3,y+9,24,5,'#2f6fa8');R(c,5,y+10,4,2,'#fff4c0');R(c,21,y+10,4,2,'#fff4c0');return cv},
 /* a platform's shelter, the station's name on the board */
 anden(o){const w=o.w*16,h=o.h*16+20,[cv,c]=mk(w,h);R(c,0,2,w,14,'#1e1a1c');R(c,1,3,w-2,12,'#2f6fa8');R(c,1,3,w-2,2,'#6aa6d8');for(let x=6;x<w;x+=8)R(c,x,6,1,9,'#24578a');for(const x of [4,w-7]){R(c,x,15,4,h-16,'#1e1a1c');R(c,x+1,15,2,h-17,'#a8b0b8')}
  R(c,9,h-9,w-18,4,'#1e1a1c');R(c,10,h-8,w-20,2,'#c08a50');R(c,11,h-5,2,5,'#1e1a1c');R(c,w-13,h-5,2,5,'#1e1a1c');R(c,10,18,w-20,8,'#1e1a1c');R(c,11,19,w-22,6,'#f4f4ee');R(c,14,21,w-28,2,'#2f6fa8');return cv},
 /* market stalls with striped awnings */
 puesto(o){const w=o.w*16,h=o.h*16+14,[cv,c]=mk(w,h),cs=[['#c83c30','#f4ece0'],['#2f7a4a','#f4ece0'],['#2f6fa8','#f4ece0'],['#d8942c','#f8f0dc']][(o.s||0)%4];
  for(const x of [2,w-4])R(c,x,8,2,h-8,'#4a3220');R(c,2,h-15,w-4,13,'#1e1a1c');R(c,3,h-14,w-6,11,'#8a5a30');R(c,3,h-14,w-6,1,'#b8804a');
  const fr=['#d84030','#e89828','#6aa838','#e8d048','#8a3a5a','#c8a878'];for(let x=5,i=0;x<w-8;x+=8,i++){R(c,x,h-13,7,5,'#5a3a1e');for(let k=0;k<3;k++){ell(c,x+1.5+k*2,h-12,1.5,1.5,fr[(i+(o.s||0))%6]);ell(c,x+1.5+k*2,h-10,1.4,1.4,bbDark(fr[(i+(o.s||0))%6],.8))}}
  R(c,0,0,w,14,'#1e1a1c');for(let x=1;x<w-1;x++){R(c,x,1,1,10,cs[((x-1)>>2)&1]);if((((x-1)>>2)&1)===0||x%4<3)R(c,x,11,1,2,bbDark(cs[((x-1)>>2)&1],.82))}return cv},
 /* a wall with a mural: woven figures, a river, a bird */
 mural(o){const w=o.w*16,h=o.h*16+16,[cv,c]=mk(w,h);bbBox(c,0,4,w,h-4,'#c8bca4');R(c,0,1,w,5,'#1e1a1c');R(c,1,2,w-2,3,'#6a5a4a');const y0=10,mh=h-18;R(c,4,y0,w-8,mh,'#2f6f9a');for(let x=4;x<w-4;x++){const y=y0+mh*.55+Math.sin(x/7)*3;R(c,x,y,1,y0+mh-y,'#2f8a4a');R(c,x,y+5+Math.sin(x/5)*2,1,3,'#58a8d8')}
  ell(c,w-18,y0+6,5,5,'#f0c040');for(let k=0;k<Math.floor((w-40)/14);k++){const X=8+k*14,Y=y0+6;const q=['#c83c30','#f4ece0','#1e1a1c'][k%3];for(let i=0;i<4;i++){R(c,X+3-i,Y+i,2+i*2,1,q);R(c,X+3-i,Y+7-i,2+i*2,1,q)}}
  R(c,w>>1,y0+4,6,2,'#fff');R(c,(w>>1)-3,y0+2,4,2,'#fff');R(c,(w>>1)+5,y0+2,4,2,'#fff');return cv},
 /* a small wooden boat pulled up on the sand */
 bote(o){const [cv,c]=mk(o.w*16,22),w=o.w*16,cs=['#d8a02c','#c83c30','#2f6fa8','#e8e4d8'][(o.s||0)%4];for(let i=0;i<12;i++){const k=Math.round(i<6?0:(i-6)*1.3);R(c,1+k+(i>9?2:0),7+i,w-2-k*2,1,'#1e1a1c');R(c,2+k+(i>9?2:0),7+i,w-4-k*2,1,i<3?'#7a4a26':i<6?cs:bbDark(cs,.75))}R(c,3,8,w-6,2,'#4a2c16');for(let x=10;x<w-8;x+=9)R(c,x,7,3,4,'#a8703c');R(c,w-7,2,2,8,'#5a3a1e');return cv},
 /* an open-air theatre: half rings of stone around a stage */
 anfiteatro(o){const w=o.w*16,h=o.h*16,[cv,c]=mk(w,h),m=w/2;for(let r=0;r<5;r++){const rx=w/2-1-r*11,ry=h-4-r*10;ell(c,m,h-2,rx,ry,'#1e1a1c');ell(c,m,h-2,rx-1,ry-1,r%2?'#a8a294':'#c4beae');ell(c,m,h-1,rx-4,ry-4,'#7c776a')}ell(c,m,h-1,w/2-58,h-54,'#8a6a44');R(c,m-26,h-12,52,12,'#1e1a1c');R(c,m-25,h-11,50,10,'#a87848');for(let x=0;x<50;x+=6)R(c,m-25+x,h-11,1,10,'#7a5430');return cv},
 /* the old stone walls of the fort */
 fuerte(o){const w=o.w*16,h=o.h*16+10,[cv,c]=mk(w,h);R(c,0,4,w,h-4,'#1e1a1c');for(let y=5;y<h-1;y+=5)for(let x=1-((y%2)*4);x<w-1;x+=9){const q=h2(x+o.x,y,55),a=Math.max(1,x),b=Math.min(w-1,x+8);R(c,a,y,b-a,4,q<.3?'#8c8474':q<.7?'#a49a86':'#b8ae98');R(c,a,y,b-a,1,'#ccc2ac')}for(let x=0;x<w;x+=14){R(c,x,0,9,6,'#1e1a1c');R(c,x+1,1,7,5,'#a49a86')}for(let k=0;k<5;k++)R(c,6+k*((w-12)/5),h-6-(k%2)*8,4,2,'#5a8a48');return cv},
 /* the old lookout tower on the hill */
 torreon(o){const w=o.w*16,h=62,[cv,c]=mk(w,h);R(c,3,8,w-6,h-8,'#1e1a1c');for(let y=9;y<h-1;y+=5)for(let x=4;x<w-4;x+=7)R(c,x,y,Math.min(6,w-4-x),4,h2(x,y,58)<.4?'#8a8478':'#a49e90');for(let x=2;x<w-4;x+=8){R(c,x,2,6,8,'#1e1a1c');R(c,x+1,3,4,7,'#a49e90')}R(c,(w>>1)-3,h-14,7,14,'#1e1a1c');R(c,(w>>1)-2,22,4,8,'#1e1a1c');return cv},
 /* a climbing frame and swings */
 juegos(o){const w=o.w*16,h=30,[cv,c]=mk(w,h);for(const x of [2,w-22,w-5]){R(c,x,4,3,h-4,'#1e1a1c');R(c,x+1,5,1,h-5,'#d8942c')}R(c,2,3,w-4,3,'#1e1a1c');R(c,3,4,w-6,1,'#e8b050');for(const x of [9,18]){R(c,x,6,1,15,'#c8c8c8');R(c,x+5,6,1,15,'#c8c8c8');R(c,x-1,21,8,2,'#c83c30')}for(let i=0;i<14;i++)R(c,w-20+i,8+i*1.3,3,3,'#2f6fa8');return cv},
 /* a street lamp */
 farol(){const [cv,c]=mk(12,38);R(c,5,8,3,30,'#1e1a1c');R(c,6,9,1,28,'#6a727a');R(c,3,36,7,2,'#1e1a1c');R(c,2,2,8,8,'#1e1a1c');R(c,3,3,6,6,'#fff0b8');R(c,4,4,3,3,'#fffbe8');R(c,3,0,6,2,'#1e1a1c');return cv},
 /* a bus shelter */
 paradero(o){const w=o.w*16,h=34,[cv,c]=mk(w,h);R(c,0,2,w,6,'#1e1a1c');R(c,1,3,w-2,4,'#c8ccd0');for(const x of [2,w-4])R(c,x,7,2,h-7,'#4a4e56');R(c,4,10,w-8,14,'rgba(150,190,210,.55)');R(c,5,h-9,w-10,3,'#8a5a30');R(c,6,h-6,2,6,'#1e1a1c');R(c,w-8,h-6,2,6,'#1e1a1c');return cv},
 /* a glasshouse */
 invernadero(o){const w=o.w*16,h=o.h*16+8,[cv,c]=mk(w,h);R(c,0,6,w,h-6,'#5a6a62');R(c,1,7,w-2,h-8,'#b8dcc8');for(let x=0;x<w;x+=8)R(c,x,4,1,h-4,'#f4fff8');for(let y=10;y<h-3;y+=7)for(let x=4;x<w-5;x+=6)ell(c,x+1,y+2,2,1.6,'#4a9a4a');R(c,0,3,w,4,'#1e1a1c');R(c,1,4,w-2,2,'#e4f4ea');R(c,(w>>1)-4,h-12,8,12,'#3a4a44');R(c,(w>>1)-3,h-11,6,11,'#8ab8a4');return cv}};
function bbCanvas(o){const k=[o.k,o.x,o.y,o.w,o.h,o.s].join('_');return BBC[k]||(BBC[k]=BBP[o.k](o))}
{const old=buildLayers;buildLayers=function(){const r=old.apply(this,arguments);
  for(const o of M.bld||[]){const cv=bbCanvas(o);PROPS.push({y:o.y+o.h-.1,cvs:cv,dx:Math.round(o.x*T+o.w*8-cv.width/2),dy:(o.y+o.h)*T-cv.height,sh:[o.x*T+o.w*8,(o.y+o.h)*T-1,Math.max(5,o.w*8-(o.k==='farol'?4:0)),o.k==='farol'?2:3]})}
  return r}}
/* ---------- drawn on the ground: rails, playing fields, the bridge's rails, a boardwalk ---------- */
const BBO={
 riel(c,o){for(let y=o.y0*T;y<o.y1*T;y++)for(let x=0;x<32;x++){const h=h2(o.x*T+x,y,71);R(c,o.x*T+x,y,1,1,h<.2?'#6a625a':h<.6?'#8a8278':h<.9?'#9c9488':'#b8b0a2')}
  for(let y=o.y0*T+1;y<o.y1*T;y+=6){R(c,o.x*T+3,y,26,3,'#4a3422');R(c,o.x*T+3,y,26,1,'#6a4c30')}for(const x of [8,22]){R(c,o.x*T+x,o.y0*T,3,(o.y1-o.y0)*T,'#3a3c44');R(c,o.x*T+x,o.y0*T,1,(o.y1-o.y0)*T,'#d0d4da')}
  for(const [a,b] of o.cr||[]){for(let y=a*T;y<(b+1)*T;y++){R(c,o.x*T-4,y,40,1,(y%16)===0?'#5a5a5e':'#74747a')}for(const x of [8,22])R(c,o.x*T+x,a*T,2,(b-a+1)*T,'#c4c8ce');for(const x of [-4,34])for(let y=a*T;y<(b+1)*T;y+=8)R(c,o.x*T+x,y,2,4,'#f0d048')}},
 cancha(c,o){const X=o.x*T,Y=o.y*T,w=o.w*T,h=o.h*T;if(o.hard){R(c,X,Y,w,h,'#3f7f6a');for(let k=0;k<w*h/60;k++)R(c,X+h2(k,o.x,3)*w,Y+h2(k,o.y,4)*h,1,1,'#4a8c76')}R(c,X+3,Y+3,w-6,1,'#f0f0e8');R(c,X+3,Y+h-4,w-6,1,'#f0f0e8');R(c,X+3,Y+3,1,h-6,'#f0f0e8');R(c,X+w-4,Y+3,1,h-6,'#f0f0e8');R(c,X+w/2,Y+3,1,h-6,'#f0f0e8');
  for(let a=0;a<60;a++)R(c,X+w/2+Math.cos(a/60*6.283)*12,Y+h/2+Math.sin(a/60*6.283)*12,1,1,'#f0f0e8');for(const s of [0,1]){const gx=s?X+w-6:X+2;R(c,gx,Y+h/2-9,4,18,'#1e1a1c');R(c,gx+1,Y+h/2-8,2,16,'#f8f8f4');const ax=s?X+w-22:X+3;R(c,ax,Y+h/2-16,19,1,'#f0f0e8');R(c,ax,Y+h/2+16,19,1,'#f0f0e8');R(c,s?ax:ax+18,Y+h/2-16,1,33,'#f0f0e8')}},
 baranda(c,o){for(const x of [o.x*T-3,(o.x+o.w)*T]){R(c,x,o.y0*T,3,(o.y1-o.y0)*T,'#5a5e66');R(c,x,o.y0*T,1,(o.y1-o.y0)*T,'#c8ccd2');for(let y=o.y0*T;y<o.y1*T;y+=10)R(c,x-1,y,5,3,'#8a8e96')}for(let y=o.y0*T;y<o.y1*T;y+=14)R(c,(o.x+o.w/2)*T-1,y,2,7,'#f0d048')},
 estrado(c,o){for(let y=o.y*T;y<(o.y+o.h)*T;y++)for(let x=o.x*T;x<(o.x+o.w)*T;x++){const v=o.v?x:y,u=v%5;R(c,x,y,1,1,u===0?'#5a3a22':u===1?'#c09060':h2(x>>2,y>>2,9)<.2?'#94683e':'#a87848')}}};
{const old=drawGroundStatics;drawGroundStatics=function(c){old(c);for(const o of M.ov||[])BBO[o.k](c,o)}}
{const old=ambFor;ambFor=function(bg){return M&&M.amb||old(bg)}}

/* ---------- a drawing board for one map ---------- */
function BB(key,w,h,fl){
  const g=Array.from({length:h},()=>Array(w).fill(fl||',')),r=prng(key+'!'),ov=[],bld=[],signs={},chests={},ents=[],b={g,w,h,ov,bld,signs,chests,ents,key};
  const inb=(x,y)=>x>=0&&y>=0&&x<w&&y<h;
  b.put=(x,y,c)=>{if(inb(x,y))g[y][x]=c};b.at=(x,y)=>inb(x,y)?g[y][x]:'';
  b.box=(x0,y0,x1,y1,c)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)b.put(x,y,c)};
  b.ell=(cx,cy,rx,ry,c,on)=>{for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1&&(!on||on.includes(b.at(x,y))))b.put(x,y,c)};
  b.lake=(cx,cy,rx,ry)=>{b.ell(cx,cy,rx+1.3,ry+1.3,'.');b.ell(cx,cy,rx,ry,'~')};
  b.hr=(y,x0,x1,n=2)=>b.box(x0,y,x1,y+n-1,'=');b.vr=(x,y0,y1,n=2)=>b.box(x,y0,x+n-1,y1,'=');
  /* a winding path through points, n tiles wide */
  b.path=(pts,n=2,c='=')=>{for(let i=0;i+1<pts.length;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],s=Math.max(Math.abs(bx-ax),Math.abs(by-ay))*2;for(let k=0;k<=s;k++){const x=Math.round(ax+(bx-ax)*k/s),y=Math.round(ay+(by-ay)*k/s);b.box(x,y,x+n-1,y+n-1,c)}}};
  /* the edge of the map: trees (or c) wherever nothing else was drawn */
  b.rim=(c='T',n=1)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++)if((x<n||y<n||x>=w-n||y>=h-n)&&(g[y][x]===(fl||',')||g[y][x]==='.'))g[y][x]=c};
  const clear=(x,y,ww,hh)=>{for(let j=-0;j<hh;j++)for(let i=0;i<ww;i++)if(![',','.','"'].includes(b.at(x+i,y+j))&&!(fl==='_'&&b.at(x+i,y+j)==='_'))return false;return true};
  /* rows of houses inside a block; every house keeps a strip of open ground in front */
  b.lots=(x0,y0,x1,y1,o={})=>{const a=o.w||[2,3],hh=o.h||2,st=o.step||hh+2,gap=o.gap||1;for(let y=y0;y+hh-1<=y1;y+=st){let x=x0;while(x+a[0]-1<=x1){const ww=Math.min(x1-x+1,a[0]+Math.floor(r()*(a[1]-a[0]+1)));if(ww>=a[0]&&clear(x,y,ww,hh)&&!(o.skip&&r()<o.skip))b.box(x,y,x+ww-1,y+hh-1,'$');x+=ww+gap}}};
  b.b=(k,x,y,w2,h2_,o)=>{const gr=b.at(x,Math.min(h-1,y+h2_-1)),gc=gr==='='?'¤':gr==='.'?'§':gr==='_'?'▓':'&';b.box(x,y,x+w2-1,y+h2_-1,gc);bld.push(Object.assign({k,x,y,w:w2,h:h2_,s:bld.length},o))};
  b.lamps=ps=>{for(const [x,y] of ps)if(clear(x,y,1,1))b.b('farol',x,y,1,1)};
  const onField=(x,y)=>ov.some(o=>o.k==='cancha'&&x>=o.x&&x<o.x+o.w&&y>=o.y&&y<=o.y+o.h+1);
  b.trees=(x0,y0,x1,y1,p,c='T')=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(!g[y]||g[y][x]!==','||r()>=p||onField(x,y))continue;let ok=!'='.includes(b.at(x,y-1)||'?');
    for(let j=-2;j<=1&&ok;j++)for(let i=-1;i<=1;i++)if('$&¤§IC'.includes(b.at(x+i,y+j)||'?')||(j>=0&&b.at(x+i,y+j)==='=')){ok=false;break}if(ok)g[y][x]=c}};
  b.reeds=(x0,y0,x1,y1,p)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(g[y]&&g[y][x]===','&&r()<p)g[y][x]='"'};
  b.sign=(x,y,...ls)=>{b.put(x,y,'I');signs[x+','+y]=ls};b.chest=(x,y)=>{b.put(x,y,'C');chests[x+','+y]='sp:'+key};
  b.npc=(id,look,x,y,o)=>{for(const [i,j] of [[0,1],[-1,1],[1,1],[0,2]])if(y+j<h-1&&x+i>0&&x+i<w-1&&b.at(x+i,y+j)==='T')b.put(x+i,y+j,',');if(!WALK.has(b.at(x,y)))b.put(x,y,fl==='_'?'_':',');ents.push(Object.assign({id:key+'_'+id,kind:'npc',look,x,y,dir:'down',fixed:1},o))};
  b.foe=(x,y,party)=>{if(!WALK.has(b.at(x,y)))b.put(x,y,',');ents.push({kind:'enemy',x,y,party,lv:[7,4]})};
  b.done=(name,es,o)=>{for(let t=0;t<3;t++)for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++)if(g[y][x]==='~'&&[[1,0],[-1,0],[0,1],[0,-1]].filter(([i,j])=>g[y+j][x+i]==='~').length<2)g[y][x]=[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>g[y+j][x+i]==='.')?'.':(fl||',')==='~'?'~':',';
    MAPS[key]=Object.assign({name,g:{es},floor:fl||',',bg:'field',song:'epew',trees:'koyam',region:'place',rows:g.map(q=>q.join('')),w,h,ov,bld,signs,chests,ents},o);return b};
  return b}
const sayL=(...ls)=>()=>say(ls);
const CAST='(en castellano)';

/* ---------- the side quest: a trawün for everyone in San Pedro ---------- */
QUESTS.sptrawun={t:'collect',title:L('','San Pedro mew trawün','Un trawün en San Pedro'),giver:'c_sanpedro',look:'kuku',fem:1,who:'Papay',
 ask:[L('Papay','Mari mari, pu weche. Tüfachi waria mew fentren mapuche mülekeiñ, welu trawükelaiñ.','Hola, jóvenes. En esta ciudad vivimos muchos mapuche, pero no nos juntamos.'),
  L('Papay','Kiñe trawün dewmayaiñ Laguna Grande inaltu. Mütrümafimün kom taiñ pu lamngen?','Vamos a hacer un trawün a la orilla de la Laguna Grande. ¿Invitan a todos nuestros hermanos y hermanas?'),
  L('','Kom San Pedro mew ka Concepción mew.','Hay una persona a quien invitar en cada barrio de San Pedro, y una en Concepción.')],
 wait:[L('Papay','Petu mütrümlafimün kom taiñ pu lamngen.','Todavía no han invitado a todos nuestros hermanos y hermanas.')],
 parts:{concepcion:1,candelaria:1,bocasur:1,costa:1,huertos:1,grande:1,michaihue:1,idahue:1,andalue:1,lomas:1},
 done:[L('Papay','Kom küpaingün! Chaltu may, pu weche.','¡Vienen todos! Gracias, jóvenes.'),
  L('Papay','Fewla San Pedro mew ka allküngeay mapudungun.','Ahora en San Pedro también se va a escuchar el mapudungun.')],
 gift:()=>{S.flags.sp_trawun=1;S.gold+=150;S.items.ngulliw+=4;S.items.mudai+=3;return L('','Pataka kechu mari ngülliw, meli ngülliw ka küla mudai.','Ciento cincuenta ngülliw, cuatro piñones y tres mudai. El trawün los espera en el anfiteatro de la Laguna Grande.')}};
const SPN=()=>Object.keys(QUESTS.sptrawun.parts).filter(p=>S.flags['qp:sptrawun:'+p]).length;
/* one guest per neighbourhood: what they say before, when invited, and afterwards */
const guest=(p,hello,yes)=>()=>{const k='qp:sptrawun:'+p,q=qs('sptrawun');if(q!==1||S.flags[k])return say(S.flags[k]?[yes[yes.length-1]]:hello);
  S.flags[k]=1;persist();sfx('pick');const n=SPN(),t=Object.keys(QUESTS.sptrawun.parts).length;
  say([L('Kallfüray','Kiñe trawün müleay Laguna Grande inaltu. Küpayaimi?','Va a haber un trawün junto a la Laguna Grande. ¿Vendrás?')].concat(yes,[L('','('+n+'/'+t+')',n<t?'Invitados: '+n+' de '+t+'.':'Ya están todos invitados. Vuelvan donde la papay, en San Pedro Histórico.')]))};
{const old=questLog;questLog=function(){const q=QUESTS.sptrawun,n=SPN(),t=Object.keys(q.parts).length;
  q.title.es='Un trawün en San Pedro'+(qs('sptrawun')===1?' ('+n+' de '+t+' invitados)':'');return old()}}

/* ---------- the Biotrén ---------- */
const BIOTREN={c_concepcion:['Concepción',[17,44]],sp_candelaria:['Juan Pablo II',[41,30]],sp_huertos:['Diagonal Biobío',[41,20]],c_lomas:['Lomas Coloradas',[41,20]]};
function biotren(key){const o=Object.keys(BIOTREN).filter(k=>k!==key&&S.flags['v:'+k]);
  if(!o.length)return say([L('Asistente','El tren para en las estaciones que ya conocen. Den una vuelta por los barrios y vuelvan.',CAST)]);
  choose({m:'Chew amuaimün?',es:'Biotrén: ¿a qué estación van?'},o.map(k=>({m:BIOTREN[k][0],g:gl(MAPS[k].name),v:k})).concat([{m:'◀',g:gl('Ahora no'),v:'x'}]),v=>{if(!v||v==='x')return;const p=BIOTREN[v][1];sfx('door');AU.name=null;loadMap(v,p[0],p[1]);P.dir='down'},true,true)}
const trainman=(b,x,y)=>b.npc('tren','vecino',x,y,{talk:()=>biotren(b.key),bub:['¡Al tren!']});

/* ============================================================ CONCEPCIÓN */
{const b=BB('c_concepcion',72,52);
 b.box(0,47,71,51,'~');b.box(0,46,71,46,'.');                                                    /* the Biobío */
 for(const y of [8,18,28,38])b.hr(y,2,69);for(const x of [10,22,35,48])b.vr(x,2,45);b.vr(35,0,51);b.vr(60,8,30);b.box(35,46,36,51,'=');
 /* the plaza: the fountain, trees, the cathedral on its west side, the courts on the south */
 b.box(24,20,34,27,'=');for(const [x,y] of [[25,21],[33,21],[25,26],[33,26],[25,23],[33,24]])b.put(x,y,'T');b.b('pileta',28,22,3,3);b.sign(27,27,L('','Plaza de la Independencia','El centro de Concepción'),L('Kallfüray','Kuyfi tüfa mew mapuche mapu müten mülefuy.','Antes aquí solo había tierra mapuche.'));
 b.b('iglesia',14,22,6,4);b.b('publico',24,31,8,4,{col:'#c8c2b0',roof:'#4e5a66',flag:1});b.sign(33,35,L('','Tribunales de Justicia','El palacio de los tribunales'));
 /* the market and the shopping street */
 b.b('publico',12,11,8,4,{col:'#b86a4a',roof:'#7a8a94'});b.sign(21,16,L('','Mercado','El mercado de Concepción'));for(let i=0;i<3;i++)b.b('puesto',12+i*3,16,2,1,{s:i});
 for(const [x,y,f,s] of [[24,11,5,0],[30,11,6,2],[24,3,4,3],[38,31,5,1],[43,31,4,4],[38,21,6,3],[43,21,5,0],[38,11,4,2]])b.b('depto',x,y,4,3,{f,s});
 b.lots(2,3,9,7);b.lots(2,11,9,17);b.lots(2,21,9,27);b.lots(2,31,9,37);b.lots(12,3,21,7);b.lots(12,31,21,37);b.lots(30,3,34,7);b.lots(38,3,47,7);b.lots(24,41,34,45);b.lots(43,11,47,17);b.lots(38,41,47,45,{skip:.2});b.lots(43,26,47,27);
 /* the station, by the river */
 b.b('publico',12,41,8,2,{col:'#d8c89a',roof:'#8a3c2c'});b.sign(20,43,L('','Biotrén · Estación Concepción','El tren a San Pedro de la Paz'));
 /* the university: the arch, the forum, the Campanil */
 b.hr(18,48,69);b.box(52,20,67,27,',');b.box(56,19,62,26,'=');b.b('arco',56,12,7,1);b.box(58,12,60,12,'=');b.box(58,10,60,19,'=');b.bld[b.bld.length-1].h=1;
 b.b('campanil',59,22,2,1);b.b('publico',50,20,5,3,{col:'#d8b888',roof:'#6a7a5a'});b.b('publico',64,20,6,3,{col:'#d8b888',roof:'#6a7a5a'});b.b('publico',50,11,5,3,{col:'#cfd4c6',roof:'#8a5a44'});b.b('publico',64,11,6,3,{col:'#cfd4c6',roof:'#8a5a44'});b.b('mural',50,25,5,1);
 b.sign(57,17,L('','Universidad de Concepción','El arco de la universidad y, más allá, el Campanil'));
 /* a lagoon to the north-east */
 b.lake(60,4.5,6,2);b.trees(50,1,70,7,.18);
 /* Parque Ecuador and the Cerro Caracol */
 b.box(50,31,69,45,',');b.path([[50,33],[56,33],[56,36],[66,36],[66,40],[54,40],[54,43],[62,43]],1,'.');b.box(50,30,50,33,'.');for(let y=32;y<46;y++)for(let x=50;x<70;x++)if(b.at(x,y)===','&&![[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>'=.'.includes(b.at(x+i,y+j)||'?'))&&h2(x,y,31)<.62)b.put(x,y,h2(x,y,32)<.2?'#':'T');
 b.b('torreon',62,41,3,2);b.sign(61,44,L('','Cerro Caracol','El mirador: desde aquí se ve todo el Biobío'),L('Llankapan','Tüfachi lewfü: kuyfi Wallmapu ñi afpun trokingefuy.','Este río: antiguamente se lo consideraba el límite de Wallmapu.'));b.chest(66,42);b.put(66,41,'.');b.put(65,42,',');
 b.lamps([[23,17],[34,17],[37,27],[47,27],[21,27],[37,37],[49,17],[34,37],[21,37],[49,29]]);b.trees(1,1,70,45,.05);b.rim();b.vr(35,0,2);
 b.b('paradero',37,16,2,1);
 b.npc('chofer','vecino',39,17,{talk:()=>micro('c_concepcion'),bub:['¡Súbanse!']});trainman(b,16,44);
 b.npc('seller','seller',18,17,{fem:1,talk:()=>citySeller('c_concepcion'),bub:['Merkeñ!']});
 b.npc('w1','teacher',30,27,{fem:1,fixed:0,talk:sayL(L('Vecina','Esta ciudad la fundaron en Penco, en 1550, y en el siglo dieciocho la trajeron para acá. Por eso nos dicen penquistas.',CAST))});
 b.npc('w2','vecino',46,29,{fixed:0,talk:sayL(L('Músico','Aquí nacieron un montón de bandas. En Conce, el que no toca guitarra toca el timbre.',CAST))});
 b.npc('foro','childf',63,25,{fem:1,talk:guest('concepcion',[L('Weche chillkatufe','Mari mari! Universidad mew mapudungun chillkatuken.','¡Hola! Estudio mapudungun en la universidad.')],[L('Weche chillkatufe','Trawün? May! Fentren chillkatufe mapudungun kimürkeingün. Kom amuaiñ.','¿Un trawün? ¡Sí! Resulta que muchos estudiantes saben mapudungun. Iremos todos.')]),bub:['Mari mari!']});
 b.npc('rio','elder',40,45,{talk:sayL(L('Fücha','Kuyfi Bío-Bío lewfü wampo mew nopangekefuy. Fewla fütrake kuykuy müley.','Antiguamente el río Biobío se cruzaba en bote. Ahora hay grandes puentes.'))});
 b.done('Concepción','La ciudad de Concepción, en la orilla norte del Biobío',{pal:'waria',pave:1,amb:'city',arrive:[35,1],bus:[38,17],edges:{up:{to:'wallmapu',x:0,y:0},down:{to:'bb_puente',x:11,y:1}}})}

/* ============================================================ the bridge */
{const b=BB('bb_puente',24,46,'~');b.box(10,0,13,45,'=');b.box(0,0,23,2,'.');b.box(0,43,23,45,'.');b.box(10,0,13,45,'=');
 for(const [x,y] of [[4,9],[4,16],[4,23],[4,30],[4,37],[5,9],[5,23],[5,37]])b.put(x,y,'#');b.ell(18.5,20,3,3.4,'.');b.ell(18.5,20,1.6,1.8,'"');b.ov.push({k:'baranda',x:10,w:4,y0:2,y1:44});
 b.rim();b.sign(14,2,L('','Bío-Bío lewfü','El río Biobío'),L('Llankapan','Tüfachi lewfü Pewenmapu mew tuwi, lafken püle amuy.','Este río viene de Pewenmapu y va hacia el mar.'));b.put(15,2,'.');
 b.npc('pesca','fisher',13,18,{dir:'right',talk:sayL(L('Pescador','Esos pilares son del puente viejo. Se lo llevó el terremoto del 2010.',CAST))});
 b.npc('nino','child',10,31,{dir:'left',talk:sayL(L('Pichi wentru','Lelinge! Kiñe wala weyülküley!','¡Mira! ¡Una huala está nadando!'))});
 b.done('Bío-Bío kuykuy','El puente sobre el Biobío',{bg:'coast',song:'coast',pal:'waria',pave:1,amb:'waves',floor:'~',arrive:[11,1],edges:{up:{to:'c_concepcion',x:35,y:50},down:{to:'c_sanpedro',x:30,y:1}}})}

/* ============================================================ SAN PEDRO: ten neighbourhoods, 56 x 40 each */
const SPW=56,SPH=40;
/* 1. San Pedro Histórico: the fort, the old streets, the Laguna Chica */
{const b=BB('c_sanpedro',SPW,SPH);
 b.box(0,0,55,3,'~');b.box(0,4,55,4,'.');b.box(30,0,31,5,'=');b.hr(6,2,53);b.hr(18,0,40);b.hr(28,14,55);b.vr(14,18,39);b.vr(30,5,29);b.vr(4,6,37);b.hr(36,4,22);b.vr(22,28,37);
 b.b('fuerte',36,9,8,1);b.b('fuerte',36,14,3,1);b.b('fuerte',41,14,3,1);b.box(37,10,42,13,',');b.sign(40,16,L('','Fuerte San Pedro de la Paz','El fuerte español que vigilaba el río, de comienzos del siglo XVII'),L('Kallfüray','Lewfü trokiñmafi epu mapu. Pu wingka tüfa mew malal dewmaingün, llükaingün may!','El río separaba dos tierras. Los wingka hicieron aquí un fuerte: ¡tenían miedo!'));b.box(39,15,41,17,',');b.put(40,16,'I');
 b.b('iglesia',18,9,4,3,{col:'#e4dcc8'});b.box(16,13,27,16,'=');for(const [x,y] of [[17,14],[26,14],[17,16],[26,16]])b.put(x,y,'T');b.b('pileta',21,14,2,1);
 b.lots(7,8,13,17);b.lots(24,8,29,11);b.lots(6,21,12,34);b.lots(17,21,28,26);b.lots(17,31,21,34);b.lots(33,21,38,26);b.lots(25,31,30,37);
 b.lake(43.5,34.5,8,3.2);b.box(34,34,35,35,'.');b.path([[34,30],[34,38]],1);b.b('bote',36,32,2,1,{s:1});b.sign(35,37,L('','Laguna Chica','La laguna pequeña de San Pedro'),L('Rayen','Pichi lafken, welu lif ko niey.','Es una laguna pequeña, pero tiene agua limpia.'));
 b.trees(33,7,54,27,.1);b.trees(46,7,54,27,.35);b.trees(32,29,54,39,.12);b.trees(1,7,31,39,.04);b.chest(52,8);b.path([[50,7],[50,8],[51,8]],1,',');
 b.lamps([[13,19],[29,19],[32,8],[16,29],[29,30],[6,19]]);b.rim();b.box(55,28,55,29,'=');b.box(14,39,15,39,'=');b.box(0,18,0,19,'=');
 b.npc('q','kuku',24,15,{id:'q_sptrawun',fem:1,talk:()=>questTalk('sptrawun'),bub:['!']});b.b('paradero',33,17,2,1);
 b.npc('chofer','vecino',35,18,{talk:()=>micro('c_sanpedro'),bub:['¡Súbanse!']});
 b.npc('w1','elder',9,7,{fixed:0,talk:sayL(L('Vecino','Este es el San Pedro viejo. Todo lo demás era campo, dunas y laguna cuando yo era chico.',CAST))});
 b.npc('w2','fisherw',37,37,{fem:1,talk:sayL(L('Vecina','En la Laguna Chica aprendió a nadar medio San Pedro. El otro medio se cayó del bote.',CAST))});
 b.npc('m1','childf',20,27,{fem:1,fixed:0,talk:sayL(L('Pichi domo','Tañi ruka mew epu dungun mew nütramkakeiñ.','En mi casa conversamos en dos lenguas.'))});
 b.done('San Pedro Histórico','San Pedro de la Paz: el sector histórico, junto al río',{bg:'coast',pal:'waria',pave:1,amb:'city',trees:'koyam',arrive:[54,28],bus:[33,18],edges:{up:{to:'bb_puente',x:11,y:44},right:{to:'wallmapu',x:0,y:0},left:{to:'sp_candelaria',x:54,y:18},down:{to:'sp_grande',x:14,y:1}}})}

/* 2. Candelaria: Villa San Pedro, Villa Pehuén, the municipality, Juan Pablo II station */
{const b=BB('sp_candelaria',SPW,SPH);
 b.box(0,0,55,2,'~');b.box(0,3,55,3,'.');b.box(44,4,45,39,'-');b.ov.push({k:'riel',x:44,y0:4,y1:40,cr:[[18,19],[34,35]]});
 b.hr(5,2,42);b.hr(18,0,55);b.hr(34,2,54);b.vr(6,5,35);b.vr(20,5,39);b.vr(34,5,35);b.vr(49,18,35);b.hr(26,6,35);
 b.lots(9,8,18,16,{w:[2,2]});b.lots(23,8,32,16,{w:[2,2]});b.lots(9,21,18,24,{w:[2,2]});b.lots(9,29,18,32,{w:[2,2]});b.lots(2,8,5,16,{w:[2,3]});b.lots(2,21,5,32);b.lots(36,7,42,12,{w:[3,3]});b.lots(9,36,18,38);b.lots(23,36,42,38);b.lots(51,21,54,32);b.lots(47,6,54,16,{w:[2,3]});
 b.b('publico',23,21,8,3,{col:'#e0d8c0',roof:'#3e6a8a',flag:1});b.sign(32,24,L('','Municipalidad de San Pedro de la Paz','La municipalidad, en la Villa San Pedro'));
 b.ov.push({k:'cancha',x:24,y:29,w:8,h:4,hard:1});b.box(24,29,31,32,',');b.b('juegos',36,15,4,1);
 b.sign(8,7,L('','Villa San Pedro','Una de las villas más antiguas del barrio'));b.sign(22,7,L('','Villa Pehuén','Una villa con nombre de árbol'),L('Rayen','Pewen: tüfachi villa pewen ñi üy niey. Welu chew müley pewen?','Pewen: esta villa tiene nombre de araucaria. ¿Pero dónde están las araucarias?'));
 b.box(40,21,43,33,'=');b.box(36,21,39,33,',');b.b('anden',41,23,2,1);b.b('anden',41,31,2,1);b.box(44,22,45,28,'¤');b.bld.push({k:'tren',x:44,y:22,w:2,h:7,s:1});b.sign(39,28,L('','Biotrén · Juan Pablo II','Estación Juan Pablo II'));trainman(b,41,28);
 b.lamps([[19,20],[33,20],[8,25],[36,20],[47,20],[22,33],[5,33]]);b.trees(1,4,54,38,.07);b.chest(53,37);b.rim();b.box(20,39,21,39,'=');b.box(0,18,0,19,'=');b.box(55,18,55,19,'=');b.box(0,22,0,23,'=');b.box(0,22,6,23,'=');b.box(0,18,0,19,'T');b.box(1,18,1,19,'=');b.box(44,4,45,4,'-');b.box(44,39,45,39,'-');
 b.npc('m','teacher',29,25,{fem:1,talk:guest('candelaria',[L('Kimelfe','Mari mari. Chillkatuwe mew mapudungun kimeltuken.','Hola. Enseño mapudungun en la escuela.')],[L('Kimelfe','Trawün? Tañi pu chillkatufe iñchiñ amuaiñ. Ayüwaingün!','¿Un trawün? Voy a ir con mis estudiantes. ¡Se van a alegrar!')]),bub:['Mari mari!']});
 b.npc('w1','vecino',17,27,{fixed:0,talk:sayL(L('Vecino','A las siete de la mañana aquí no cabe un alfiler. Los puentes son un solo taco hasta Conce.',CAST))});
 b.npc('kid','child',27,31,{talk:sayL(L('Pichi wentru','Pelota mew aukantuiñ. Ka palin ayüken!','Jugamos a la pelota. ¡El palin también me gusta!'))});
 b.npc('seller','seller',38,19,{fem:1,talk:()=>citySeller('sp_candelaria'),bub:['Kofke!']});
 b.done('Candelaria','Candelaria: Villa San Pedro, Villa Pehuén y la estación Juan Pablo II',{pal:'waria',pave:1,amb:'city',arrive:[54,18],edges:{left:{to:'sp_bocasur',x:54,y:22},right:{to:'c_sanpedro',x:1,y:18},down:{to:'sp_huertos',x:20,y:1}}})}

/* 3. Boca Sur: the river's mouth, the boats, the feria, the community museum */
{const b=BB('sp_bocasur',SPW,SPH);
 for(let y=0;y<SPH;y++){const s=7+Math.round(2*Math.sin(y/6)+Math.sin(y/2.3)*.6);b.box(0,y,s,y,'~');b.box(s+1,y,s+4,y,'.')}
 b.box(0,0,55,3,'~');b.box(9,4,55,5,'.');b.ell(12,7,5,3,'.');
 b.vr(16,8,37);b.vr(30,8,39);b.vr(43,8,37);b.hr(8,16,53);b.hr(22,14,55);b.hr(36,16,53);b.hr(29,16,44);b.hr(15,16,44);
 b.lots(19,11,28,13,{w:[2,2]});b.lots(33,11,41,13,{w:[2,2]});b.lots(19,18,28,20,{w:[2,2]});b.lots(19,25,28,27,{w:[2,2]});b.lots(19,32,28,34,{w:[2,2]});b.lots(46,11,53,20,{w:[2,2]});b.lots(46,25,53,34,{w:[2,2]});
 b.b('publico',33,18,6,2,{col:'#c8604a',roof:'#e0b84a'});b.sign(40,20,L('','Museo Comunitario de Boca Sur','La memoria del barrio, contada por sus vecinos'));b.b('mural',33,25,8,1);b.b('mural',46,6,6,1);
 for(let i=0;i<4;i++)b.b('puesto',18+i*3,5+0,2,1,{s:i});b.box(16,6,30,7,'=');b.sign(31,7,L('','Feria','La feria del barrio'));
 b.b('bote',10,11,2,1,{s:0});b.b('bote',11,15,2,1,{s:1});b.b('bote',10,20,2,1,{s:2});b.b('bote',12,26,2,1,{s:3});
 b.ov.push({k:'cancha',x:33,y:31,w:9,h:4,hard:1});b.ell(12,33,2.4,3,'"',['.']);
 b.lamps([[18,10],[29,24],[42,24],[18,24],[45,21],[32,17],[29,31]]);b.trees(17,9,54,38,.05);b.chest(11,37);b.rim('T');b.box(55,22,55,23,'=');b.box(30,39,31,39,'=');b.box(55,3,55,5,'.');b.box(55,4,55,5,'T');
 b.npc('m','fisherw',13,18,{fem:1,talk:guest('bocasur',[L('Challwafe','Mari mari. Lewfü ka lafken trawüingu tüfa mew.','Hola. Aquí se juntan el río y el mar.')],[L('Challwafe','Trawün? May, amuan. Challwa yean taiñ iyael.','¿Un trawün? Sí, iré. Llevaré pescado para que comamos.')]),bub:['Mari mari!']});
 b.npc('w1','elder',38,21,{talk:sayL(L('Vecino','Nos trajeron en los años ochenta, de distintas tomas de Concepción. Nadie nos preguntó.',CAST),L('Vecino','Pero el barrio lo levantamos nosotros: las calles, las sedes, este museo. Eso se cuenta aquí adentro.',CAST))});
 b.npc('w2','kuku',25,7,{fem:1,talk:sayL(L('Feriante','¡Lleve cochayuyo, lleve piure fresquito! A usted le hago precio, mijita.',CAST)),bub:['¡Casera!']});
 b.npc('kid','childf',37,28,{fem:1,fixed:0,talk:sayL(L('Pichi domo','Tüfa mural iñchiñ dewmafiyiñ. Tüfey iñche ñi üñüm!','Este mural lo hicimos nosotros. ¡Ese pájaro es mío!'))});
 b.npc('seller','seller',21,7,{talk:()=>citySeller('sp_bocasur'),bub:['Merkeñ!']});
 b.done('Boca Sur','Boca Sur: la desembocadura del Biobío, las lanchas y la feria',{bg:'coast',song:'coast',pal:'waria',pave:1,amb:'waves',trees:'lafken',arrive:[54,22],edges:{right:{to:'sp_candelaria',x:1,y:22},down:{to:'sp_costa',x:30,y:1}}})}

/* 4. San Pedro de la Costa: the dunes, the beach, the new blocks in their stages */
{const b=BB('sp_costa',SPW,SPH);
 for(let y=0;y<SPH;y++){const s=8+Math.round(2.2*Math.sin(y/7+1)+Math.sin(y/2.9)*.6);b.box(0,y,s,y,'~');b.box(s+1,y,s+8,y,'.')}
 for(const [x,y,a,c] of [[15,8,2.4,1.6],[17,27,2.6,2],[14,35,2,1.5],[18,17,1.8,1.4]])b.ell(x,y,a,c,'"',['.']);
 b.vr(21,3,37);b.vr(30,0,15);b.vr(24,24,39);b.vr(38,3,37);b.vr(52,6,37);b.hr(14,18,55);b.hr(24,21,53);b.hr(36,21,53);b.hr(4,21,53);
 for(const [x,y,s,f] of [[24,7,0,4],[24,11,1,4],[33,7,2,5],[33,11,3,4],[41,8,4,4],[47,8,0,5],[24,18,3,4],[29,18,0,4],[34,18,1,4],[41,18,2,5],[47,18,4,4],[41,28,1,4],[47,28,3,4],[41,32,0,5],[47,32,2,4]])b.b('depto',x,y,x===33||x===34?4:4,2,{f:f-1,s});
 b.lots(27,27,36,34,{w:[2,3]});
 b.sign(23,6,L('','San Pedro de la Costa · Primera etapa','Los primeros edificios'));b.sign(40,17,L('','San Pedro de la Costa · Segunda etapa','Los edificios nuevos'));b.sign(40,27,L('','San Pedro de la Costa · Tercera etapa','Todavía están construyendo'));
 b.b('juegos',28,22,4,1);b.lamps([[20,13],[32,13],[40,13],[51,13],[23,23],[37,23],[40,26],[51,35]]);
 b.trees(20,2,54,38,.05);b.box(9,20,20,20,'.');b.chest(12,30);b.rim();b.box(30,0,31,0,'=');b.box(55,14,55,15,'=');b.box(24,39,25,39,'=');
 b.foe(14,12,['pichifotra','pichifotra']);b.foe(15,31,['fotra','pichifotra']);
 b.npc('m','childf',26,16,{fem:1,talk:guest('costa',[L('Weche domo','Mari mari. Iñche tüfa mew llegün, welu tañi chuchu Tirua tuwi.','Hola. Yo nací aquí, pero mi abuela viene de Tirúa.')],[L('Weche domo','Trawün? Tañi chuchu iñchiw amuayu. Rume ayüway!','¿Un trawün? Iré con mi abuela. ¡Se va a poner muy contenta!')]),bub:['Mari mari!']});
 b.npc('w1','teacher',36,25,{fem:1,fixed:0,talk:sayL(L('Vecina','Por fin tenemos casa propia. Ahora falta que nos pongan consultorio y micro, ¿no?',CAST))});
 b.npc('w2','fisher',12,21,{dir:'left',talk:sayL(L('Challwafe','Lafken illkule, tüfa mew mülelayaimün: wente wingkul amuaimün.','Si el mar se enoja, no se queden aquí: suban al cerro.'),L('','(Tsunami)','El cartel dice: vía de evacuación, hacia los cerros.'))});
 b.npc('kid','child',29,23,{talk:sayL(L('Pichi wentru','Wüle kürüf küpale volantin üpümkayan!','¡Mañana, cuando venga el viento, voy a hacer volar un volantín!'))});
 b.done('San Pedro de la Costa','San Pedro de la Costa: la playa, las dunas y los edificios nuevos',{bg:'coast',song:'coast',pal:'waria',pave:1,amb:'waves',trees:'lafken',arrive:[54,14],edges:{up:{to:'sp_bocasur',x:30,y:38},right:{to:'sp_huertos',x:1,y:14},down:{to:'sp_michaihue',x:24,y:1}}})}

/* 5. Huertos Familiares: the garden plots, dirt lanes, Diagonal Biobío station */
{const b=BB('sp_huertos',SPW,SPH);
 b.box(44,0,45,39,'-');b.ov.push({k:'riel',x:44,y0:0,y1:40,cr:[[26,27]]});
 b.vr(20,0,26);b.hr(14,0,38);b.hr(26,2,55);b.vr(26,26,39);b.vr(8,4,37);b.hr(4,8,38,1);b.hr(35,8,40,1);b.vr(37,4,35,1);b.vr(50,4,36,1);
 /* each family's plot: a fence, a house, beds of wheat and vegetables */
 const plot=(x,y,w,h)=>{for(let i=0;i<w;i++){b.put(x+i,y,'f');b.put(x+i,y+h-1,'f')}for(let j=0;j<h;j++){b.put(x,y+j,'f');b.put(x+w-1,y+j,'f')}b.put(x+(w>>1),y+h-1,',');b.box(x+1,y+1,x+3,y+2,'$');for(let i=x+5;i<x+w-1;i++)for(let j=y+1;j<y+h-2;j++)if((i-x)%3!==1)b.put(i,j,'W')};
 for(const [x,y,w,h] of [[10,6,9,7],[23,6,12,7],[10,17,9,8],[23,17,13,8],[10,28,14,6],[29,28,7,6]])plot(x,y,w,h);
 b.b('invernadero',2,6,4,3);b.b('invernadero',2,18,4,3);b.b('invernadero',2,30,4,3);b.lots(2,11,6,12,{w:[3,3]});
 for(const [x,y] of [[12,36],[16,36],[30,36],[34,36]])b.put(x,y,'M');
 b.box(40,12,43,25,'=');b.b('anden',41,14,2,1);b.b('anden',41,23,2,1);b.box(44,13,45,20,'¤');b.bld.push({k:'tren',x:44,y:13,w:2,h:8,s:1});b.sign(39,16,L('','Biotrén · Diagonal Biobío','Estación Diagonal Biobío'));trainman(b,41,18);b.hr(18,38,40,1);b.box(38,14,40,15,'=');
 /* the edge of Los Batros */
 b.lake(53,14,1.6,7);b.reeds(47,4,55,24,.25);b.lots(47,30,49,34);b.trees(1,1,43,38,.04);b.trees(47,28,54,38,.15);
 b.sign(22,3,L('','Huertos Familiares','El barrio de los huertos'));b.chest(54,3);b.box(51,3,53,4,',');b.b('juegos',30,24-22,4,1);
 b.rim();b.box(20,0,21,0,'=');b.box(0,14,0,15,'=');b.box(26,39,27,39,'=');b.box(55,26,55,27,'=');b.box(44,0,45,0,'-');b.box(44,39,45,39,'-');
 b.foe(51,30,['pichifotra','fotra']);
 b.npc('m','elder',14,26,{talk:guest('huertos',[L('Ngankafe','Mari mari. Poñü ka awar ngankeiñ tüfa mew.','Hola. Aquí sembramos papas y habas.')],[L('Ngankafe','Trawün? Kümey! Poñü ka awar yean.','¿Un trawün? ¡Qué bien! Llevaré papas y habas.')]),bub:['Mari mari!']});
 b.npc('w1','kuku',30,15,{fem:1,fixed:0,talk:sayL(L('Vecina','De aquí salía la verdura para todo Concepción. Mi mamá partía con el carretón antes de aclarar.',CAST))});
 b.npc('m2','fisherw',36,20,{fem:1,talk:sayL(L('Ngankafe','Küyen adkintukefiñ: feymew kimken chumül ñi ngankayal.','Yo miro la luna: así sé cuándo hay que sembrar.'))});
 b.npc('seller','seller',22,16,{talk:()=>citySeller('sp_huertos'),bub:['Kofke!']});
 b.done('Huertos Familiares','Huertos Familiares: las parcelas, las siembras y la estación',{trees:'koyam',arrive:[20,1],edges:{up:{to:'sp_candelaria',x:20,y:38},left:{to:'sp_costa',x:54,y:14},right:{to:'sp_grande',x:1,y:26},down:{to:'sp_idahue',x:26,y:1}}})}

/* 6. Laguna Grande: the lagoon, the amphitheatre, the wetland of Los Batros */
{const b=BB('sp_grande',SPW,SPH);
 b.lake(31,16,13.5,8.5);b.ell(20,11,3,2.5,'.');b.ell(41,22,4,2.5,'~');b.ell(27,17,2.2,1.4,'.');b.ell(27,17,1.3,.8,'T');
 b.path([[14,0],[14,5],[12,9],[12,20],[15,26],[24,29],[38,29],[46,25],[49,18],[48,9],[42,5],[30,3],[19,4],[14,5]],2);b.path([[0,26],[15,26]],2);b.path([[38,29],[38,39]],2);
 /* the wetland, crossed by a boardwalk */
 for(const [x,y,a,c] of [[5,10,3,2.4],[6,18,2.6,2],[4,33,2.8,2],[10,34,2.4,1.8]])b.ell(x,y,a,c,'~');b.reeds(1,3,11,38,.5);b.box(1,14,11,14,'=');b.ov.push({k:'estrado',x:1,y:14,w:11,h:1,v:1});b.box(7,28,7,37,'=');b.ov.push({k:'estrado',x:7,y:28,w:1,h:10});
 b.sign(11,13,L('','Humedal Los Batros · Santuario de la Naturaleza','Los Batros, junto a la Laguna Grande'),L('Rayen','Malliñ mew ko ürkütukey. Ko ngenole, üñüm ngelayay.','En el humedal descansa el agua. Si no hay agua, no habrá pájaros.'));
 /* the amphitheatre and its lawn */
 b.b('anfiteatro',19,31,9,4);b.box(18,35,29,37,',');b.sign(29,34,L('','Anfiteatro','El anfiteatro de San Pedro de la Paz'));b.path([[24,30],[30,31],[30,36],[23,37]],1);
 /* the rowing club, the jetty, the houses on the east shore */
 b.box(37,25,38,28,'=');b.box(37,22,38,24,'=');b.ov.push({k:'estrado',x:37,y:22,w:2,h:5});b.b('bote',34,26,2,1,{s:2});b.b('bote',40,26,2,1,{s:0});b.b('publico',42,30,6,2,{col:'#e4e0d4',roof:'#2f6fa8'});b.sign(41,32,L('','Club de remo','Aquí guardan los botes'));
 b.lots(51,4,54,24,{w:[3,3],step:5});b.lots(42,34,53,37,{w:[3,4],gap:2});b.trees(1,1,54,38,.09);b.trees(16,1,47,3,.4);b.chest(53,28);b.put(52,28,',');
 b.rim();b.box(14,0,15,0,'=');b.box(0,26,0,27,'=');b.box(38,39,39,39,'=');
 b.foe(8,23,['fotra','pichifotra']);b.foe(9,8,['pichifotra','pichifotra','dron']);b.foe(32,38-1,['fotra','fotra']);
 b.npc('m','vecino',13,15,{talk:guest('grande',[L('Malliñ kamañ','Mari mari. Tüfachi malliñ mew fentren üñüm mongeley.','Hola. En este humedal viven muchos pájaros.')],[L('Malliñ kamañ','Trawün, tüfa inaltu? Fey mew nütramkayan chumngechi ñi mongeken malliñ.','¿Un trawün, aquí cerca? Entonces voy a contar cómo vive el humedal.')]),bub:['Mari mari!']});
 b.npc('w1','teacher',44,27,{fem:1,fixed:0,talk:sayL(L('Vecina','Querían hacer un mall al lado del humedal. Se hizo una votación en la comuna, y la gente dijo que no.',CAST),L('Vecina','Después lo declararon santuario de la naturaleza. No todo, pero algo es algo.',CAST))});
 b.npc('kid','childf',38,23,{fem:1,dir:'up',talk:sayL(L('Pichi domo','Küla wala ka kiñe pichi wala! Rakifiñ.','¡Tres hualas y una hualita! Las conté.'))});
 /* once everyone has been invited, the trawün itself */
 const T3=(id,look,x,y,o)=>b.npc(id,look,x,y,Object.assign({req:'sp_trawun'},o));
 T3('t1','kuku',21,36,{fem:1,talk:sayL(L('Papay','Lelimün! Kom trokiñ mew küpaingün. Waria mew ka lof ngeyiñ.','¡Miren! Vinieron de todas partes. En la ciudad también somos un lof.')),bub:['Mapudungun!']});
 T3('t2','teacher',24,36,{fem:1,talk:sayL(L('Kimelfe','Tañi pu chillkatufe wüne ñi dungun mew nütramkaingün tüfachi antü.','Hoy mis estudiantes conversaron por primera vez en su lengua.'))});
 T3('t3','fisherw',26,35,{fem:1,talk:sayL(L('Challwafe','Challwa müley, poñü müley, mültrün müley. Imün!','Hay pescado, hay papas, hay catuto. ¡Coman!'))});
 T3('t4','elder',19,35,{talk:sayL(L('Ngankafe','Ka küyen ka trawüaiñ. Feypiyiñ kom.','El otro mes nos vamos a juntar de nuevo. Lo dijimos todos.'))});
 T3('t5','child',28,36,{talk:sayL(L('Pichi wentru','Iñche ka mapudunguan!','¡Yo también voy a hablar mapudungun!'))});
 b.done('Laguna Grande','Laguna Grande: los senderos, el anfiteatro y el humedal Los Batros',{bg:'coast',song:'epew',amb:'waves',trees:'mawida',arrive:[14,1],edges:{up:{to:'c_sanpedro',x:14,y:38},left:{to:'sp_huertos',x:54,y:26},down:{to:'sp_andalue',x:38,y:1}}})}

/* 7. Michaihue: villas, the school, the feria, the wetland at its back */
{const b=BB('sp_michaihue',SPW,SPH);
 for(let y=0;y<SPH;y++){const s=5+Math.round(1.6*Math.sin(y/6+2)+Math.sin(y/2.1)*.5);b.box(0,y,s,y,'~');b.box(s+1,y,s+5,y,'.')}
 b.vr(24,0,37);b.hr(12,13,55);b.hr(5,13,53);b.vr(13,5,37);b.vr(34,12,39);b.vr(45,5,37);b.hr(21,13,46);b.hr(29,13,53);b.hr(36,13,53);
 b.lots(16,8,22,10,{w:[2,3]});b.lots(27,8,43,10,{w:[2,2]});b.lots(48,8,54,10);b.lots(16,15,22,19,{w:[2,3]});b.lots(16,24,22,27);b.lots(37,24,43,27,{w:[3,3]});b.lots(16,32,22,34);b.lots(27,32,32,34);b.lots(37,32,43,34);b.lots(48,32,54,34);
 b.b('publico',27,16,7-1,3,{col:'#e0c878',roof:'#a83c30',flag:1});b.sign(26,19,L('','Escuela de Michaihue','La escuela del barrio'));b.ov.push({k:'cancha',x:37,y:15,w:7,h:5,hard:1});
 for(let i=0;i<3;i++)b.b('puesto',27+i*2,25,2,1,{s:i+1});b.box(26,26,33,28,'=');b.sign(33,24,L('','Feria de Michaihue','Los domingos, la feria'));
 b.b('depto',37,1,4,3,{f:3,s:1});b.b('depto',48,1,4,3,{f:3,s:4});b.b('depto',28,1,4,3,{f:3,s:2});b.b('mural',16,2,6,1);
 b.lake(50.5,22.5,3,3.4);b.reeds(47,15,55,28,.4);b.trees(12,1,54,38,.06);b.lamps([[23,14],[33,14],[44,14],[15,23],[36,23],[23,31],[44,31]]);b.chest(54,18);b.put(53,18,',');
 b.rim();b.box(24,0,25,0,'=');b.box(55,12,55,13,'=');b.box(34,39,35,39,'=');b.box(34,36,35,39,'=');
 b.npc('m','kuku',30,27,{fem:1,talk:guest('michaihue',[L('Kuku','Mari mari, pu weche. Mültrün fendeken tüfachi feria mew.','Hola, jóvenes. Vendo catuto en esta feria.')],[L('Kuku','Trawün? Mültrün dewmayan. Kom che iyay!','¿Un trawün? Voy a hacer catuto. ¡Va a comer todo el mundo!')]),bub:['Mültrün!']});
 b.npc('w1','vecino',38,30,{fixed:0,talk:sayL(L('Vecino','Aquí nos conocemos todos: si a alguien se le llueve la casa, al otro día hay veinte vecinos en el techo.',CAST))});
 b.npc('kid','child',29,20,{talk:sayL(L('Pichi wentru','Michaihue: «michay» müley tüfachi üy mew, pi ñi kimelfe.','Michaihue: en este nombre está «michay», dice mi profesora.'))});
 b.npc('w2','teacher',40,17,{fem:1,talk:sayL(L('Entrenadora','¡Corran, corran! Este año le ganamos a Lomas Coloradas, va a ver.',CAST))});
 b.npc('seller','seller',28,26,{talk:()=>citySeller('sp_michaihue'),bub:['Merkeñ!']});
 b.done('Michaihue','Michaihue: las villas, la escuela y la feria',{bg:'coast',pal:'waria',pave:1,amb:'city',trees:'lafken',arrive:[24,1],edges:{up:{to:'sp_costa',x:24,y:38},right:{to:'sp_idahue',x:1,y:12},down:{to:'c_lomas',x:1,y:14}}})}

/* 8. Idahue: the wooded hillside, big gardens, trails */
{const b=BB('sp_idahue',SPW,SPH);
 b.box(44,0,45,39,'-');b.ov.push({k:'riel',x:44,y0:0,y1:40,cr:[[24,25]]});
 b.path([[0,12],[8,12],[14,8],[26,6],[26,0]],2);b.path([[26,6],[34,10],[36,18],[30,24],[18,26],[12,20],[8,12]],2);b.path([[30,24],[55,24]],2);b.path([[18,26],[18,39]],2);b.path([[18,32],[28,34],[38,32],[40,25]],2);
 const casa=(x,y,w=4)=>{b.box(x,y,x+w-1,y+1,'$')};
 for(const [x,y,w] of [[16,11,4],[22,10,4],[29,12,4],[16,16,4],[23,15,5],[29,18,4],[20,21,4],[4,16,4],[3,22,5],[9,29,4],[4,6,4],[14,3,4],[31,4,4],[38,6,4],[38,13,4],[22,29,5],[30,29,4],[23,36,5],[32,36,4],[48,28,4]])casa(x,y,w);
 b.b('pileta',26,19,2,1);b.sign(29,8,L('','Idahue','Un barrio jardín entre los árboles'));
 /* the trail to the lookout */
 b.path([[47,26],[49,20],[52,14],[49,8],[52,4]],1);b.b('torreon',49,3,2,1);b.sign(51,5,L('','Mirador','Desde aquí se ve la Laguna Grande'),L('Nawel','Tüfa mew lafken, malliñ ka lewfü pengekey.','Desde aquí se ven la laguna, el humedal y el río.'));b.chest(53,2);b.put(53,3,',');b.put(52,3,',');
 b.trees(1,1,43,38,.2);b.trees(46,1,54,38,.42);b.lamps([[13,11],[27,9],[35,14],[29,27],[17,29]]);
 b.rim();b.box(26,0,27,0,'=');b.box(0,12,0,13,'=');b.box(18,39,19,39,'=');b.box(55,24,55,25,'=');b.box(44,0,45,0,'-');b.box(44,39,45,39,'-');
 b.foe(50,17,['dron','dron']);b.foe(12,35,['pichifotra','pichifotra']);
 b.npc('m','kuku',20,14,{fem:1,talk:guest('idahue',[L('Lawentuchefe','Mari mari. Tüfachi mawida mew petu müley foye, külon ka fill lawen.','Hola. En este bosque todavía hay canelo, maqui y toda clase de remedios.')],[L('Lawentuchefe','Trawün? Lawen yean, ka tañi ñawe.','¿Un trawün? Llevaré remedios, y a mi hija.')]),bub:['Mari mari!']});
 b.npc('w1','vecino',33,26,{fixed:0,talk:sayL(L('Vecino','Yo salgo a trotar todos los días. Bueno, casi todos. Bueno, hoy es el primero.',CAST))});
 b.npc('w2','teacher',10,14,{fem:1,talk:sayL(L('Vecina','Las chucaos cantan al lado de mi ventana. Por eso no me cambio de aquí por nada.',CAST))});
 b.npc('m2','child',49,21,{talk:sayL(L('Pichi wentru','Chukaw man püle dunguy: küme amulerkeaiñ!','El chucao cantó a la derecha: ¡nos va a ir bien en el camino!'))});
 b.done('Idahue','Idahue: el barrio jardín entre los árboles del cerro',{bg:'forest',trees:'mawida',arrive:[26,1],edges:{up:{to:'sp_huertos',x:26,y:38},left:{to:'sp_michaihue',x:54,y:12},right:{to:'sp_andalue',x:1,y:24},down:{to:'c_lomas',x:18,y:1}}})}

/* 9. Andalué: the residential hills, winding streets, the shops, the quarry pond */
{const b=BB('sp_andalue',SPW,SPH);
 b.path([[38,0],[38,6],[30,10],[16,9],[8,14],[8,22],[0,24]],2);b.path([[8,22],[18,28],[32,27],[44,22],[46,12],[38,6]],2);b.path([[18,28],[20,35],[34,36],[46,32],[44,22]],2);b.path([[16,9],[22,18],[32,18],[30,10]],2);b.path([[32,18],[32,27]],2);
 for(const [x,y,w] of [[18,13,4],[24,13,4],[10,4,5],[17,5,4],[23,5,5],[31,5,4],[42,4,5],[49,14,5],[36,11,5],[36,16,5],[24,22,5],[14,20,4],[3,8,4],[2,17,5],[3,29,5],[11,31,4],[24,31,5],[31,31,4],[37,28,5],[49,26,5],[49,33,5]])b.box(x,y,x+w-1,y+1,'$');
 b.b('publico',34,22,8,2,{col:'#d8dce0',roof:'#4a4e56'});b.sign(43,25,L('','Boulevard Andalué','Tiendas y cafés'));b.ell(52,20,2,2,'~');b.b('juegos',21,33-7,4,1);
 b.sign(14,12,L('','Andalué','Un barrio en los cerros, al sur de la laguna'));b.lamps([[13,11],[29,13],[36,9],[20,20],[34,20],[17,30],[36,33],[47,24]]);
 b.trees(1,1,54,38,.2);b.box(47,0,54,3,',');b.trees(47,0,54,3,.6);b.chest(53,2);b.path([[48,11],[53,6],[53,3]],1,',');b.rim();b.box(38,0,39,0,'=');b.box(0,24,0,25,'=');
 b.foe(51,30,['dron','pichifotra']);
 b.npc('m','vecino',26,20,{talk:guest('andalue',[L('Vecino','Mari mari... pichin mapudungun kimün. ¿Está bien dicho?','Hola... sé poquito mapudungun. ¿Está bien dicho?'),L('Kallfüray','Kümey! Amulenge!','¡Bien! ¡Sigue!')],[L('Vecino','Trawün? Iñche... pepi amuan?','¿Un trawün? ¿Yo... puedo ir?'),L('Kallfüray','May, küpange! Trawün mew mapudungun kimngekey.','¡Sí, ven! En el trawün se aprende mapudungun.'),L('Vecino','Chaltu may! Amuan!','¡Gracias! ¡Iré!')])});
 b.npc('w1','teacher',40,26,{fem:1,fixed:0,talk:sayL(L('Vecina','Aquí en el cerro el aire es otra cosa. Lo malo es que para comprar el pan hay que bajar en auto.',CAST))});
 b.npc('w2','elder',12,17,{talk:sayL(L('Jardinero','Trabajo en estos jardines hace veinte años. Antes esto era puro pino, y antes del pino, bosque.',CAST))});
 b.npc('seller','seller',37,25,{fem:1,talk:()=>citySeller('sp_andalue'),bub:['Kofke!']});
 b.done('Andalué','Andalué: las casas de los cerros, al sur de la Laguna Grande',{pal:'asfalto',amb:'meadow',trees:'mawida',arrive:[38,1],edges:{up:{to:'sp_grande',x:38,y:38},left:{to:'sp_idahue',x:54,y:24}}})}

/* 10. Lomas Coloradas: the southern suburb, the shopping strip, the station */
{const b=BB('c_lomas',SPW,SPH);
 b.box(44,0,45,39,'-');b.ov.push({k:'riel',x:44,y0:0,y1:40,cr:[[14,15],[28,29]]});
 b.hr(14,0,53);b.hr(28,3,53);b.vr(18,0,37);b.vr(28,14,39);b.vr(5,5,37);b.vr(38,5,37);b.hr(5,5,39);b.hr(36,5,53);b.vr(51,14,37);b.hr(21,5,39);
 b.lots(8,8,16,12,{w:[2,2]});b.lots(21,8,36,12,{w:[2,3]});b.lots(8,17,16,19,{w:[2,2]});b.lots(8,24,16,26,{w:[2,2]});b.lots(8,31,16,34,{w:[2,2]});b.lots(21,31,26,34);b.lots(31,31,36,34);b.lots(1,17,3,34,{w:[3,3]});b.lots(47,4,54,12,{w:[2,3]});b.lots(47,18,49,34,{w:[3,3]});b.lots(21,2,42,3,{w:[2,3]});b.lots(3,2,15,3);
 /* the shopping strip */
 for(const [x,w,cl,rf] of [[21,6,'#e0b050','#7a3a2c'],[31,6,'#8ab0a0','#4a5a66']])b.b('publico',x,17,w,2,{col:cl,roof:rf});for(let i=0;i<2;i++)b.b('puesto',21+i*3,25,2,1,{s:i});b.sign(27,20,L('','Lomas Coloradas · comercio','Las tiendas de la avenida'));
 b.b('publico',31,24,6,3,{col:'#d8d4c4',roof:'#2f7a4a'});b.sign(30,27,L('','Biblioteca','La biblioteca del barrio'));
 b.box(40,17,43,27,'=');b.b('anden',41,18,2,1);b.b('anden',41,25,2,1);b.box(44,17,45,24,'¤');b.bld.push({k:'tren',x:44,y:17,w:2,h:8,s:1});b.sign(40,16,L('','Biotrén · Lomas Coloradas','Estación Lomas Coloradas'));trainman(b,41,22);
 b.b('juegos',29,12,4,1);b.b('iglesia',8,20-3,0+3,2,{col:'#e8e0cc'});b.trees(1,1,54,38,.06);b.lamps([[17,16],[27,16],[37,16],[17,30],[30,30],[37,30],[7,23],[50,16]]);b.chest(53,25);b.put(53,24,',');
 b.rim();b.box(18,0,19,0,'=');b.box(0,14,0,15,'=');b.box(28,39,29,39,'=');b.box(44,0,45,0,'-');b.box(44,39,45,39,'-');
 b.npc('m','elder',25,22,{talk:guest('lomas',[L('Ayekafe','Mari mari. Pun mew trutrukatuken; tañi pu karukatu ayükeingün... kiñeke mew.','Hola. De noche toco la trutruka; a mis vecinos les gusta... a veces.')],[L('Ayekafe','Trawün? Trutruka yean! Laguna mew kom che allkütuaeyew.','¿Un trawün? ¡Llevaré la trutruka! En la laguna la va a escuchar toda la gente.')]),bub:['Mari mari!']});
 b.npc('w1','teacher',35,22,{fem:1,fixed:0,talk:sayL(L('Vecina','Con el tren llego a Conce en un ratito. Con la micro me alcanzo a leer el Quijote.',CAST))});
 b.npc('kid','childf',33,27,{fem:1,talk:sayL(L('Pichi domo','Biblioteca mew kiñe mapudungun chillka müley. Epu rupa chillkatufiñ!','En la biblioteca hay un libro en mapudungun. ¡Lo leí dos veces!'))});
 b.npc('w2','vecino',10,22,{talk:sayL(L('Vecino','Le dicen Lomas Coloradas por la tierra, que es roja. Lave usted la ropa blanca aquí y me cuenta.',CAST))});
 b.npc('seller','seller',23,26,{talk:()=>citySeller('c_lomas'),bub:['Merkeñ!']});
 b.done('Lomas Coloradas','Lomas Coloradas: el sur de San Pedro, el comercio y la estación',{pal:'waria',pave:1,amb:'city',arrive:[28,38],edges:{up:{to:'sp_idahue',x:18,y:38},left:{to:'sp_michaihue',x:34,y:38},down:{to:'wallmapu',x:0,y:0}}})}

/* ---------- the three ways in from Wallmapu, the names in the log and on the micro, the chests ---------- */
const SPKEYS=['c_concepcion','c_sanpedro','sp_candelaria','sp_bocasur','sp_costa','sp_huertos','sp_grande','sp_michaihue','sp_idahue','sp_andalue','c_lomas'];
for(const k of SPKEYS)PLACEDEF[k]={kind:k==='c_concepcion'||k==='c_sanpedro'?'city':'barrio',name:k==='c_sanpedro'?'San Pedro de la Paz':MAPS[k].name,es:MAPS[k].g.es,cl:1};
for(const [k,d] of [['c_concepcion','down'],['c_sanpedro','left'],['c_lomas','up']]){if(!WORLDPTS[k])continue;const [ax,ay]=MAPS[k].arrive;
  MAPS.wallmapu.enter[WP(k)]={to:k,x:ax,y:ay,dir:d};PLACE_AT[WP(k)]=k;MAPS.wallmapu.signs[WP(k+'_sign')]=[L('',k==='c_lomas'?'San Pedro de la Paz · Lomas Coloradas':PLACEDEF[k].name,PLACEDEF[k].es)]}
const SPCHEST={c_concepcion:()=>{S.gold+=90;return L('','Aylla mari ngülliw!','Noventa ngülliw.')},c_sanpedro:()=>{S.items.kofke+=4;return L('','Meli kofke!','Cuatro kofke.')},
 sp_candelaria:()=>{S.gold+=60;return L('','Kayu mari ngülliw!','Sesenta ngülliw.')},sp_bocasur:()=>{S.items.charki+=3;S.gold+=30;return L('','Küla charki ka küla mari ngülliw!','Tres charki y treinta ngülliw.')},
 sp_costa:()=>{S.items.merken+=3;return L('','Küla merkeñ!','Tres merkeñ.')},sp_huertos:()=>{S.items.lawen+=2;S.items.kofke+=2;return L('','Epu lawen ka epu kofke!','Dos lawen y dos kofke.')},
 sp_grande:()=>{S.items.diwen+=2;S.gold+=50;return L('','Epu diweñ ka kechu mari ngülliw!','Dos diweñ y cincuenta ngülliw.')},sp_michaihue:()=>{S.items.mudai+=3;return L('','Küla mudai!','Tres mudai.')},
 sp_idahue:()=>{S.items.lawen+=3;return L('','Küla lawen!','Tres lawen.')},sp_andalue:()=>{S.gold+=80;return L('','Pura mari ngülliw!','Ochenta ngülliw.')},c_lomas:()=>{S.items.ngulliw+=5;return L('','Kechu ngülliw!','Cinco piñones.')}};
{const old=openChest2;openChest2=function(x,y,what){if(typeof what==='string'&&what.startsWith('sp:')){sfx('lvl');return say([SPCHEST[what.slice(3)]()])}return old(x,y,what)}}
