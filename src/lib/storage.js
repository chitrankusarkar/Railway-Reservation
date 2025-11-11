// Frontend-only localStorage shims. Replace with real API when backend is ready.
export function saveUser(payload){
  const users = JSON.parse(localStorage.getItem("rrs_users") || "[]");
  if(users.some(u=>u.email===payload.email)) throw new Error("Email already registered");
  const toSave = { id: crypto.randomUUID(), ...payload };
  users.push(toSave);
  localStorage.setItem("rrs_users", JSON.stringify(users));
  return { id: toSave.id, name: toSave.name, email: toSave.email, phone: toSave.phone, gender: toSave.gender, age: toSave.age };
}
export function findUserByCredentials(email, password){
  const users = JSON.parse(localStorage.getItem("rrs_users") || "[]");
  return users.find(u=>u.email===email && u.password===password);
}
export function saveBooking(record){
  const bookings = JSON.parse(localStorage.getItem("rrs_bookings") || "[]");
  bookings.push(record);
  localStorage.setItem("rrs_bookings", JSON.stringify(bookings));
}
