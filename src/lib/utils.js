export function createFakeJWT(payload){
  const header = btoa(JSON.stringify({ alg:"HS256", typ:"JWT" }));
  const body = btoa(JSON.stringify(payload));
  const sig = btoa("frontend-only-signature");
  return `${header}.${body}.${sig}`;
}
export function parseFakeJWT(token){
  try { const [,body] = token.split("."); return JSON.parse(atob(body)); } catch { return null; }
}
export function generatePNR(){
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for(let i=0;i<10;i++) out += chars[Math.floor(Math.random()*chars.length)];
  return out;
}
