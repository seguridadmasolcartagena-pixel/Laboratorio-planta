/* unión y normalización de datos: lo usan la carga del histórico y la página */
const AREAS={AGUAS:'Aguas de proceso',EDARI:'EDARI',ESTERIFICACION:'Esterificación',GLICERINA:'Glicerina',METANOL:'Columna de metanol',VARIAS:'Muestras varias','PRETRATAMIENTO UCO':'Pretratamiento','PRETRATAMIENTO SOFT':'Pretratamiento, colza y soja',SEPARADORA:'Separadora 390S1',TRANSESTERIFICACION:'Transesterificación'};
const HOJA={'CALD_A':'CALD-A','CALD_B':'CALD-B','291P4(263V8)':'291P4 (263V8)','291P4':'291P4 (263V8)','DegummedOil(Sal500S1)':'Degummed Oil (500S1)','166S1B':'166S1','166S1(P3)':'166S1','Separator390S1entradasalida':'Separator 390S1','Separator390S1entradaysalid':'Separator 390S1','Methanolcolumn':'Methanol column','BleachingEarthWaste2018':'Bleaching Earth Waste','BleachingEarthWaste2019':'Bleaching Earth Waste','BleachingEarthWaste2020':'Bleaching Earth Waste','BleachingEarthWaste2021':'Bleaching Earth Waste','263_GLI_V8':'166_GLI_V8'};
const hojaCanon=h=>HOJA[h.replace(/\s+/g,'')]||h.replace(/\s+/g,' ').trim();
const SOLO_ATRIBUTO=/^(Separator|Filtro|Crude Oil)/;
const limpiaPunto=o=>o.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Z0-9]/g,'');
/* bloques: [{clave,h,cols:[[id,uni]],filas:[[f,h,m,o,c,...v]]}] → uno por hoja, sin repetidos; los primeros mandan */
function unir(bloques){const cols=[],ix={},filas=[],porMuestra={},vistas=new Set();
 for(const b of bloques){const map=b.cols.map(([id,u])=>{const k=id+'·'+u;if(ix[k]===undefined){ix[k]=cols.length;cols.push([id,u])}return ix[k]});
  for(const r of b.filas){const v=[];map.forEach((j,i)=>{const x=r[5+i];if(x!==''&&x!==null&&x!==undefined&&(v[j]===undefined))v[j]=x});const con=v.map((x,j)=>x===undefined?'':j+'='+x).filter(Boolean).join(';');if(!con)continue;
   const m=limpiaPunto(r[2]||''),o=limpiaPunto(r[3]||'');const km=/\d{3}/.test(m)?r[0]+'|'+m+'|'+o:'',kv=r[0]+'|'+r[1]+'|'+o+'|'+con;
   if(km&&porMuestra[km]){const q=porMuestra[km];let choca=false;v.forEach((x,j)=>{if(x!==undefined&&q[5+j]!==undefined&&q[5+j]!==x)choca=true});if(!choca){v.forEach((x,j)=>{if(x!==undefined&&q[5+j]===undefined)q[5+j]=x});continue}}
   if(vistas.has(kv))continue;vistas.add(kv);const n=[r[0],r[1],r[2],r[3],r[4]];v.forEach((x,j)=>{n[5+j]=x});filas.push(n);if(km&&!porMuestra[km])porMuestra[km]=n}}
 for(const f of filas)for(let j=0;j<cols.length+5;j++)if(f[j]===undefined)f[j]='';filas.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]<b[1]?-1:a[1]>b[1]?1:0);return{cols,filas}}
