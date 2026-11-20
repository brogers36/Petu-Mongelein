/* ============================================================
   PAUSE MENU
   ============================================================ */
function openPause(){
  choose({m:'Menu',es:'Menú'},[
    {m:'Iyael · lawen',g:gl('Comida y remedios'),v:'items'},
    {m:'Pu kellualu',g:gl('El grupo: estado de cada uno'),v:'stats'},
    {m:'Dungun',g:gl('Raíces y terminaciones'),v:'words'},
    {m:'Chemkün · kulliñ',g:gl('Objetos y animales compañeros'),v:'obj'},
    {m:'Glosa: '+(glossOn()?'castellano':'ngelay'),g:glossOn()?'Mostrar solo mapudungun':'Mostrar la glosa en castellano',v:'lang'},
    {m:'Ül: '+(AU.muted?'ngelay':'müley'),g:'N',v:'mus'},
    {m:'Wüñon',g:gl('Volver al inicio (se guarda el avance)'),v:'title'},
    {m:'◀',v:'x'}],v=>{
    if(v==='title')return goTitle();
    if(v==='items')choose({m:'Iyael · lawen',es:'¿Qué usas?'},itemOpts().concat([{m:'◀',v:'x'}]),k=>{if(!k||k==='x')return;
      choose({m:ITEMS[k].m,es:'¿Para quién?'},S.party.map(x=>({m:MEMBERS[x].name+' · '+S.pm[x].hp+'/'+maxHP(x),v:x})),x=>{if(x===null)return;const l=useItem(k,x);persist();say([l||L('','Pepi femlan.','No se puede.')])},true,true)},true);
    else if(v==='stats'){const g=Object.keys(GEAR).filter(k=>S.gear[k]).map(k=>GEAR[k].m).join(', ')||'—';
      say(S.party.map(x=>{const b=MEMBERS[x],st=mStats(x);return L(b.name,TERR[b.terr]+' · '+b.role+' · '+S.pm[x].hp+'/'+st.max,b.es+' · fuerza '+st.atk+' · defensa '+st.def+' · newen: '+ABIL[b.abil].m)}).concat(
        [L('','kimün '+S.lvl+' ('+S.xp+'/'+xpNeed()+') · '+numW(S.gold)+' ngülliw','Nivel '+S.lvl+' · '+S.gold+' ngülliw · equipo: '+g)]))}
    else if(v==='words'){const ls=S.roots.map(r=>L('',ROOTS[r].m+'  '+conj(r,1,0)+' · '+conj(r,2,0)+' · '+conj(r,3,0),ROOTS[r].es));
      ls.push(L('','-fiñ · -fiyu · -fiyiñ','yo · nosotros dos · nosotros (lo hacemos a él/ella/ellos)'));
      ls.push(L('','-afiñ · -afiyu · -afiyiñ  (a ka -yafiñ)','futuro: un golpe preparado para la próxima ronda'));say(ls)}
    else if(v==='obj'){const ls=S.obj.map(k=>L('',OBJS[k].m,OBJS[k].es)).concat(S.pets.map(k=>L('',PETS[k].m+' · '+PETS[k].cost+'✦',PETS[k].es)));say(ls.length?ls:[L('','Ngelay.','Todavía no tienen nada.')])}
    else if(v==='lang'){S.gloss=glossOn()?'none':'es';LANG=S.gloss;persist();updLang&&updLang();openPause()}
    else if(v==='mus'){toggleMute();openPause()}
  },true);
}
function openBook(cb){cb&&cb()}
