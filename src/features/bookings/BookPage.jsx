import React, { useEffect, useState } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import Input from "../../components/ui/Input.jsx";
import Select from "../../components/ui/Select.jsx";
import { HARD_TRAINS } from "../../lib/mockTrains.js";
import { useAuth } from "../auth/AuthContext.jsx";
import { generatePNR } from "../../lib/utils.js";
import { saveBooking } from "../../lib/storage.js";
import { generateTicketPDF } from "../../lib/pdf.js";

export default function BookPage(){
  const { trainId, cls } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const params = new URLSearchParams(location.search);
  const date = params.get("date") || new Date().toISOString().slice(0,10);

  const train = HARD_TRAINS.find(t => t.id === trainId);
  if (!train) return <div className="max-w-3xl mx-auto px-4 py-10">Train not found.</div>;
  const classInfo = train.classes[cls];
  if (!classInfo) return <div className="max-w-3xl mx-auto px-4 py-10">Class not found.</div>;

  // If user is not logged in → redirect before showing passenger details page
  useEffect(() => {
    if (!user) {
      navigate(`/login?msg=login_required`);
    }
  }, [user]);

  const [count, setCount] = useState(1);
  const [passengers, setPassengers] = useState([{ name: "", age: "", gender: "" }]);

  useEffect(() => {
    setPassengers(prev => {
      const next = [...prev];
      if (count > next.length) while (next.length < count) next.push({ name:"", age:"", gender:"" });
      else if (count < next.length) next.length = count;
      return next;
    });
  }, [count]);

  const total = count * classInfo.price;

  const bookNow = () => {
    // Validate passenger details
    for (let p of passengers) {
      if (!p.name || !p.age || !p.gender) {
        alert("Please fill all passenger details before booking.");
        return;
      }
    }

    const pnr = generatePNR();
    const record = {
      pnr, userId: user.id, trainId: train.id, trainName: train.name, cls, date,
      source: train.source, destination: train.destination, depart: train.depart, arrive: train.arrive,
      passengers, total, bookedAt: new Date().toISOString()
    };

    saveBooking(record);
    generateTicketPDF(record);
    navigate(`/my-bookings?pnr=${pnr}`);
  };

  const updatePassenger = (i, data) => setPassengers(prev => prev.map((p,idx)=> idx === i ? data : p));

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="rounded-2xl border p-5 bg-white">
        <div className="font-semibold text-lg">{train.name} <span className="text-slate-500">({train.id})</span></div>
        <div className="text-sm text-slate-600">{train.source} → {train.destination} · {train.depart} - {train.arrive}</div>
        <div className="mt-1 text-sm text-slate-600">Class: {cls} · Date: {date}</div>

        <div className="mt-5 border-t pt-5">
          <div className="text-sm text-slate-500">How many tickets?</div>
          <div className="flex items-center gap-3">
            <button onClick={() => setCount(c => Math.max(1, c - 1))} className="px-3 py-1 rounded-lg border">-</button>
            <div className="font-semibold">{count}</div>
            <button onClick={() => setCount(c => Math.min(classInfo.avail, c + 1))} className="px-3 py-1 rounded-lg border">+</button>
          </div>
        </div>

        <div className="mt-5 grid gap-4">
          {passengers.map((p,i)=>(
            <div key={i} className="border rounded-xl p-4">
              <div className="font-semibold mb-2">Passenger {i+1}</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <Input label="Name" value={p.name} onChange={(v)=>updatePassenger(i,{...p,name:v})} />
                <Input label="Age" type="number" value={p.age} onChange={(v)=>updatePassenger(i,{...p,age:v})} />
                <Select label="Gender" value={p.gender} setValue={(v)=>updatePassenger(i,{...p,gender:v})} options={["Male","Female","Other"]} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex justify-between">
          <div className="text-slate-600">Total Fare</div>
          <div className="text-2xl font-bold">₹{total}</div>
        </div>

        <button onClick={bookNow} className="mt-5 w-full px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-black">
          Confirm & Generate Ticket
        </button>
      </div>
    </div>
  );
}
