// Switch to real Express + MySQL endpoints later.
const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

async function req(path, { method="GET", body, token } = {}){
  const headers = { "Content-Type":"application/json" };
  if(token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${BASE}${path}`, { method, headers, body: body? JSON.stringify(body): undefined });
  if(!res.ok) throw new Error(await res.text() || res.statusText);
  return res.status === 204 ? null : res.json();
}

export const api = {
  // Example shapes for your teammate:
  login: (email,password)=>req("/api/auth/login",{ method:"POST", body:{ email,password } }),
  register: (payload)=>req("/api/auth/register",{ method:"POST", body: payload }),
  searchTrains: ({source,destination,date})=>req(`/api/trains?source=${encodeURIComponent(source||"")}&destination=${encodeURIComponent(destination||"")}&date=${encodeURIComponent(date||"")}`),
  createBooking: ({ token, payload })=>req("/api/bookings",{ method:"POST", body: payload, token }),
  getBookings: ({ token })=>req("/api/bookings",{ token })
};
