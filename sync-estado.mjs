import {writeFileSync} from 'node:fs';
const url=process.env.ESTADO_SOURCE_URL;
if(!url){console.log('Sin fuente configurada');process.exit(0)}
// La fuente debe responder {"lineas":[{"id":"L","estado":"fuera","detalle":""}]}
const res=await fetch(url,{signal:AbortSignal.timeout(15000)});
if(!res.ok)throw new Error('HTTP '+res.status); // al fallar no se escribe: queda el último válido
const {lineas}=await res.json();
const ok=(lineas||[]).filter(l=>l.id&&['normal','restringida','fuera'].includes(l.estado));
if(!ok.length)throw new Error('Respuesta sin líneas válidas');
writeFileSync('estado-lineas.json',JSON.stringify({schema:1,updated_at:new Date().toISOString(),source:url,ttl_sec:900,
  lineas:Object.fromEntries(ok.map(l=>[l.id,{estado:l.estado,detalle:l.detalle||''}]))}));
