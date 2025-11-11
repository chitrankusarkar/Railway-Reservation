import { jsPDF } from "jspdf";
export function generateTicketPDF(record){
  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.text("RailReserve - eTicket", 14, 20);
  doc.setFontSize(11);
  doc.text(`PNR: ${record.pnr}`, 14, 30);
  doc.text(`Passenger(s): ${record.passengers.length} | Class: ${record.cls} | Date: ${record.date}`, 14, 38);
  doc.text(`${record.trainName} (${record.trainId})`, 14, 46);
  doc.text(`${record.source} → ${record.destination}   ${record.depart} - ${record.arrive}`, 14, 54);
  doc.text("Passengers:", 14, 66);
  let y = 74;
  record.passengers.forEach((p, i) => { doc.text(`${i+1}. ${p.name || "—"} | Age: ${p.age || "—"} | Gender: ${p.gender || "—"}`, 20, y); y += 8; });
  y += 6;
  doc.setFontSize(12);
  doc.text(`Total Fare: ₹${record.total}`, 14, y);
  const filename = `ticket_${record.pnr}.pdf`;
  doc.save(filename);
}
