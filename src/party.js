/* ============================================================
   ACTIVE PARTY (Dec 2026, Brandon: four in battle, swap at the kütral)
   S.roster is everyone who has joined; S.party is the active group (up to PARTYMAX), led by its first member.
   Battle, the followers on the map and the victory line use S.party; the world gates, who() and the pause
   screens use the whole roster. New members wait in reserve once four are active.
   ============================================================ */
function rost(){if(!S.roster)S.roster=[];for(const id of S.party)if(!S.roster.includes(id))S.roster.push(id);return S.roster}
const inRoster=id=>rost().includes(id);
joinParty=function(id){rost();if(!S.roster.includes(id))S.roster.push(id);if(!S.pm[id])S.pm[id]={id,hp:maxHP(id),st:{}};
  if(S.party.includes(id))return;
  if(S.party.length<PARTYMAX)S.party.push(id);
  else setTimeout(()=>showBanner(MEMBERS[id].name+' · inaltu kütral',G({es:'Espera con los demás: elígelo junto a un kütral.'})||'kütral mew dullingeay'),400)};
healAll=function(){for(const id of rost()){if(!S.pm[id])S.pm[id]={id,hp:0,st:{}};S.pm[id].hp=maxHP(id);S.pm[id].st={}}};
fireSave=function(){
  healAll();S.sp=SPMAX;S.save={map:CUR,x:P.x,y:P.y};persist();sfx('heal');
  const n=nIdx(S.party.length),v=['ürkütuimi','ürkütuimu','ürkütuimün'][n],pos=['tami','tamu','tamün'][n];
  say([L('','Inaltu kütral mew '+v+'. Wiñotuay kom '+pos+' newen ka guardangekey '+pos+' femün.',(n?'Descansan':'Descansas')+' alrededor del kütral. Todo '+(n?'su':'tu')+' newen y fuerza vuelve y se guarda '+(n?'su':'tu')+' progreso.')],
    ()=>{if(rost().length>PARTYMAX)partyMenu()});
};
function partyMenu(){
  choose({m:'Kake kompañ dulliaimi?',es:'¿Eliges a otros compañeros para el camino?'},
    [{m:'May, dullian.',g:gl('Sí, elijo'),v:1},{m:'Femngechi.',g:gl('Así está bien'),v:0}],v=>{if(v)pickRound([])},true,true);
}
function pickRound(sel){
  const left=rost().filter(id=>!sel.includes(id));
  if(sel.length===PARTYMAX||!left.length)return setParty(sel);
  const num=['Kiñe','Epu','Küla','Meli'][sel.length];
  choose({m:num+' · iney amuay?',es:sel.length?'¿Quién más va? ('+(sel.length+1)+' de '+PARTYMAX+')':'¿Quién va primero? Guía al grupo en el camino.'},
    left.map(id=>{const b=MEMBERS[id],st=mStats(id);return{m:b.name+' · '+b.role,g:gl(TERR[b.terr]+' · '+S.pm[id].hp+'/'+st.max),v:id}})
      .concat(sel.length?[{m:'Fey müten.',g:gl('Nadie más'),v:'_'}]:[]),
    v=>{if(v===null)return say([L('','Felerkey ñi kompañ.','El grupo queda como estaba.')]);if(v==='_')return setParty(sel);pickRound(sel.concat([v]))},true);
}
function setParty(sel){S.party=sel;for(const id of sel)if(!S.pm[id])S.pm[id]={id,hp:maxHP(id),st:{}};persist();sfx('lvl');
  say([L('',sel.map(id=>MEMBERS[id].name).join(', ')+': amuaiñ!',sel.map(id=>MEMBERS[id].name).join(', ')+': ¡vamos!')])}
