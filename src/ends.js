/* ============================================================
   BOSS ENDINGS (Dec 23, 2026): Brandon's nine-frame sheets (src/endart.js, tools/ends_art.py).
   Each boss turns into something that lives.  The frames follow the text: frame by frame while the lines are read, and the last scene stays
   until the battle closes.  Bosses that had an ending keep their lines and only change pictures; the Barón, the secret bosses, Plastiko
   Filu, Trufken Fücha and the cash duo get lines of their own here.
   Mapudungun: drafts for review (docs/review_all.xlsx, tab 23).
   ============================================================ */
const ENDKEY={ruperto:'ruperto',ruperto2:'ruperto',taladra:'taladra',baron:'baron',sequia:'sequia',capitan:'capitan',mercurio:'mercurio',plastiko:'plastiko',plastiko5:'plastiko',trufkenfucha:'trufkenfucha',katrun:'katrun',trayenko:'trayenko',mollfun:'mollfun',palta:'palta',papel:'papel',cardenillo:'cardenillo',perfecto:'perfecto',fnewen:'fnewen',kuyulm:'kuyulm',chadikoy:'chadikoy',tromu:'tromu'},ENDIM={};
function endIm(k){const d=ENDART[k];if(!d)return null;let i=ENDIM[k];if(!i){i=ENDIM[k]=new Image();i.src=d.s}return i.complete&&i.naturalWidth?i:null}
{const old=startBattle;startBattle=function(){const r=old.apply(this,arguments);if(B)for(const e of B.en){if(ENDKEY[e.t])endIm(ENDKEY[e.t]);if(isDuo(e))endIm('duo')}return r}}   /* decoded before it is needed */
const ENDSTEP=34;   /* ticks per frame */
/* the frame for time t, blended into the next one; growth from the boss's own size to the size of the scene */
function drawEnd9(c,k,t,cx,base){const d=ENDART[k],im=endIm(k);if(!im)return false;
  const q=Math.min(8,t/ENDSTEP),i=Math.floor(q),f=q-i,mix=i<8&&f>.72?(f-.72)/.28:0,g=Math.min(1,Math.max(0,(q-2)/4)),z=(1/d.g+(1-1/d.g)*g)/2,sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  ell(c,cx,base+1,(d.w>400?46:d.w*z*.36),4,'rgba(10,16,10,.3)');
  const one=(n,a)=>{let x=cx;if(k==='duo'&&n===7)x-=Math.max(0,q-7)*150;c.globalAlpha=a;c.drawImage(im,n%3*d.w,Math.floor(n/3)*d.h,d.w,d.h,Math.round((x-d.w*z/2)*2)/2,Math.round((base+4-d.h*z)*2)/2,d.w*z,d.h*z)};
  one(i,1);if(mix>0)one(i+1,mix);c.globalAlpha=1;c.imageSmoothingEnabled=sm;return true}
/* called for every enemy the renderer draws: true when this one is ending in Brandon's art */
function end9(c,e,cx,base){const k=ENDKEY[e.t];if(!k||!(e.e9||e.tree||e.spring||e.reef||e.bloom||(e.sink&&ET[e.t].boss)))return false;
  if(!endIm(k))return false;e.e9=(e.e9||0)+1;return drawEnd9(c,k,e.e9,Math.max(cx,Math.min(112,ENDART[k].w/4)),base)}
delete ET.cardenillo.verdin;delete ET.perfecto.wildend;                             /* the old code-drawn endings, now replaced */
const END9={
  cardenillo:[['Don Cardenillo ñi trawa kom karü ngetuy.','La piel de Don Cardenillo se pone toda verde.'],['Nengümwelay. Ñi namun mew lif ko witruy.','Ya no se mueve. A sus pies corre agua limpia.'],['Pu üñüm ñi lipang mew anüpay. Rangkül choyüy.','Los pájaros se posan en sus brazos. Brotan juncos.'],['Ñuke Mapu Don Cardenillo nüfi: fewla pu üñüm ñi anüwe ngey.','Ñuke Mapu toma a Don Cardenillo: ahora es una estatua vieja, y los pájaros descansan en él.']],
  perfecto:C8END,
  fnewen:[['Ñeweñ wüdamuy. Kiñe reu küpay.','La red se suelta. Llega una ola.'],['Kollof choyüy. Kiñe pichi lame püray kura mew.','Brota cochayuyo. Un lobito marino sube a las rocas.']],
  kuyulm:[['Makina anüy. Ñi kütral chongi.','La máquina se sienta. Se le apaga el fuego.'],['Ponwi lawen choyüy. Pichike pinüyke umawtuy fey mew.','Adentro brotan helechos. Unos murciélagos se duermen ahí.']],
  chadikoy:[['Koynawe ñi pelom chongi. Ko wiñotuy.','Se apagan las luces del cangrejo. El agua vuelve.'],['Chadi wingkul ngetuy. Küla pitral küpay.','Se vuelve un cerro de sal. Llegan tres flamencos.']],
  tromu:WEND.tromu.l,
  baron:[['Barón del Humo ñi kütral chongi.','Se apaga el fuego del Barón del Humo.'],['Ñi fitruñ tromü ngetuy. Mawüni!','Su humo se vuelve una nube. ¡Y llueve!'],['Kaldera mew lawen choyüy. Chumpiru mew kiñe üñüm mülepay.','En la caldera brotan plantas. Un pájaro llega a vivir en el sombrero.'],['Ñuke Mapu Barón del Humo nüfi: fewla kiñe tukukawe ngey.','Ñuke Mapu toma al Barón del Humo: ahora es un huerto.']],
  plastiko:[['Plastiko Filu wüdamuy: botella, kahon, lazu müten.','La serpiente se desarma: solo botellas, cajas y cuerdas.'],['Kiñe reu küpay. Lafken ñi inaltu lifngetuy.','Llega una ola. La orilla del mar queda limpia otra vez.']],
  trufkenfucha:[['Mawün küpay. Kütral chongi.','Llega la lluvia. El fuego se apaga.'],['Trufken mew kiñe pichi pewen choyüy.','De la ceniza brota un pequeño pewen.']],
  katrun:[['Katrün Lewfü trafoy. Kom ko tripay!','La represa se rompe. ¡Sale toda el agua!'],['Fewla trayenko ngey. Challwa wiñotuy.','Ahora es una cascada. Vuelven los peces.']],
  trayenko:[['Kurü ko ñochi lifngetuy.','El agua negra se limpia, despacio.'],['Rangkül choyüy. Epu cisne küpay.','Brotan juncos. Llegan dos cisnes.']],
  mollfun:[['Makina ürkütuy. Kütral chongi.','La máquina descansa. El fuego se apaga.'],['Torre mew rayen püray. Kiñe pekeñ anüpay.','Las flores suben por la torre. Un pequén se viene a posar.']],
  palta:[['Palta mew kom ko tripay. Pichi ngetuy!','A la palta se le sale toda el agua. ¡Se achica!'],['Lewfü wiñotuy. Kiñe llüngki ülkantuy.','El río vuelve. Una rana canta.']],
  papel:[['Papel üñüm ngetuy, ka üpüy.','Los papeles se vuelven pájaros, y vuelan.'],['Timbre aliwen ngetuy. Kom üñüm anüpay fey mew.','El timbre se vuelve un árbol. Todos los pájaros se posan en él.']],
  duo:[['Ran tapül ngetuy!','¡La plata se vuelve hojas!'],['Kiñe chiñe küpay. Epuñpüle no: kiñepüle lefi engu!','Llega un chiñe. ¡Y los dos salen corriendo para el mismo lado!'],['Tüfachi aliwen müten mülewey.','Solo queda este árbol.']]};
function endSay(k,start,done){const hold=ms=>{const a=active;if(!a)return;const f=a.a.bind(a),g=a.b.bind(a);a.a=()=>{};a.b=()=>{};setTimeout(()=>{a.a=f;a.b=g},ms)},l=END9[k],each=Math.round((ENDSTEP*8.2*1000/60)/l.length);
  if(typeof atbModal==='function'&&B.atb)atbModal();
  say(l.map(([m,es],i)=>Object.assign(L('',m,es),{fx:()=>{if(!i){start();B.shake=8}sfx(['cast','heal','lvl','lvl'][Math.min(i,3)]);if(i===l.length-1)B.flash=8;hold(Math.min(each,2700))}})),done)}
{const old=bossStage;bossStage=function(cb){const me=this,ar=arguments;
  const fb=B.en.find(e=>e.dead&&!e.taken&&END9[ENDKEY[e.t]]);
  if(fb){const boss=ET[fb.t].boss,mins=boss?B.en.filter(e=>e!==fb&&!e.dead):[];for(const e of mins){e.taken=1;e.dead=false;e.hp=0;e.sink=1}
    fb.taken=1;fb.dead=false;fb.hp=0;fb.lunge=0;
    return endSay(ENDKEY[fb.t],()=>{fb.e9=1},()=>{for(const e of mins){e.dead=true;e.fadeT=1}fb.dead=true;fb.fadeT=1;if(boss)return victory();old.apply(me,ar)})}
  if(B.duo&&B.duo.end&&!B.duo.told&&!B.en.some(e=>!e.dead)){B.duo.told=1;return endSay('duo',()=>{if(B.duo)B.duo.e9=1},()=>old.apply(me,ar))}
  return old.apply(this,arguments)}}
{const old=drawDuo;drawDuo=function(c){const d=B.duo;if(d&&d.end&&d.e9&&endIm('duo')){d.t++;d.e9++;const al=B.en.filter(isDuo),x=Math.round(al.reduce((a,e)=>a+(e.px||80),0)/Math.max(1,al.length));if(drawEnd9(c,'duo',d.e9,Math.max(58,Math.min(112,x)),148))return}
  return old.apply(this,arguments)}}
/* ---------- the start screen ---------- */
{const t=$('title');t.style.backgroundImage='linear-gradient(rgba(8,10,26,.12),rgba(8,10,26,0) 45%,rgba(8,12,10,.38)),url('+TITLEBG+')';t.style.backgroundSize='100% 100%,cover';t.style.backgroundPosition='center,center'}
