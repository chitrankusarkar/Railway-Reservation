export const STATIONS = [
  "Kolkata", "Sealdah", "Howrah", "Bardhaman", "Durgapur", "Asansol", "Siliguri", "Patna", "Ranchi", "Bhubaneswar"
];

export const HARD_TRAINS = [
  { id: "12301", name: "Ganga Express", source: "Kolkata", destination: "Patna", depart: "06:30", arrive: "14:45", classes: { "2S": { price: 120, avail: 84 }, SL: { price: 220, avail: 62 }, AC: { price: 760, avail: 28 } } },
  { id: "12302", name: "Jadabpur Local", source: "Sealdah", destination: "Bardhaman", depart: "07:10", arrive: "09:00", classes: { "2S": { price: 50, avail: 140 }, SL: { price: 90, avail: 95 }, AC: { price: 240, avail: 40 } } },
  { id: "12303", name: "Steel City SF", source: "Howrah", destination: "Durgapur", depart: "08:00", arrive: "10:35", classes: { "2S": { price: 90, avail: 110 }, SL: { price: 160, avail: 70 }, AC: { price: 480, avail: 22 } } },
  { id: "12304", name: "Coalfield", source: "Howrah", destination: "Asansol", depart: "09:20", arrive: "12:25", classes: { "2S": { price: 95, avail: 105 }, SL: { price: 170, avail: 66 }, AC: { price: 520, avail: 16 } } },
  { id: "12305", name: "Teesta-Torsa", source: "Sealdah", destination: "Siliguri", depart: "06:10", arrive: "14:10", classes: { "2S": { price: 130, avail: 80 }, SL: { price: 240, avail: 58 }, AC: { price: 890, avail: 20 } } },
  { id: "12306", name: "Vidyasagar", source: "Howrah", destination: "Ranchi", depart: "15:05", arrive: "21:50", classes: { "2S": { price: 150, avail: 72 }, SL: { price: 260, avail: 50 }, AC: { price: 920, avail: 14 } } },
  { id: "12307", name: "Black Diamond", source: "Howrah", destination: "Asansol", depart: "17:20", arrive: "20:25", classes: { "2S": { price: 95, avail: 100 }, SL: { price: 170, avail: 60 }, AC: { price: 520, avail: 10 } } },
  { id: "12308", name: "Kanchanjungha", source: "Sealdah", destination: "Siliguri", depart: "13:00", arrive: "21:10", classes: { "2S": { price: 140, avail: 84 }, SL: { price: 260, avail: 48 }, AC: { price: 960, avail: 18 } } },
  { id: "12309", name: "Prayag Raj", source: "Kolkata", destination: "Patna", depart: "18:30", arrive: "02:45", classes: { "2S": { price: 140, avail: 64 }, SL: { price: 260, avail: 44 }, AC: { price: 880, avail: 12 } } },
  { id: "12310", name: "Coromandel", source: "Howrah", destination: "Bhubaneswar", depart: "15:00", arrive: "21:45", classes: { "2S": { price: 160, avail: 76 }, SL: { price: 280, avail: 54 }, AC: { price: 1020, avail: 16 } } }
];
