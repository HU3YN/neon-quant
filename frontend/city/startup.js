export const CITY_VERSION='4.1.0';
export const CITY_SCHEMA='6';
export function verifyMarkup(document){
  if(document.body.dataset.citySchema!==CITY_SCHEMA)throw new Error('The page and city script are from different app versions. Stop the app, extract the complete new ZIP into a new folder, copy your .env files and data folder, restart launch.bat, then press Ctrl+F5.');
  const required=['world','loading','loading-message','load-progress','enter-city','hud','minimap','quality','touch-jump','motion-state','terminal-dialog','venue-dialog','phone-dialog','open-phone','play-credits','view-toggle'];
  const missing=required.filter(id=>!document.getElementById(id));
  if(missing.length)throw new Error('City page is incomplete (missing '+missing.join(', ')+'). Re-extract the complete app ZIP and restart.');
}
export function startupDiagnostic(stage,error){
  const detail=error instanceof Error?`${error.name}: ${error.message}`:String(error);
  return `City ${CITY_VERSION}\nStep: ${stage}\n${detail.slice(0,700)}`;
}
export function graphicsRatio(quality,safe,width,height,dpr=1){
  const requested=Math.min(dpr,quality==='high'?1.5:quality==='balanced'?1.15:.8);
  return Math.min(requested,(safe?1280:2560)/Math.max(1,width,height));
}
