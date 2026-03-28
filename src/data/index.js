export const doctors = [
  { id:1, name:'Dr. Amandeep Kaur', spec:'General Medicine', fee:300, avail:true, avatar:'👩‍⚕️', exp:'8 yrs', rating:4.8, slots:['9:00','9:30','10:00','11:30','2:00','3:30','4:00','5:00'] },
  { id:2, name:'Dr. Harjot Singh', spec:'Cardiology', fee:700, avail:true, avatar:'👨‍⚕️', exp:'15 yrs', rating:4.9, slots:['9:30','10:30','11:00','2:30','4:30'] },
  { id:3, name:'Dr. Priya Sharma', spec:'Pediatrics', fee:400, avail:true, avatar:'👩‍⚕️', exp:'10 yrs', rating:4.7, slots:['9:00','10:00','11:00','11:30','3:00','4:00','5:00'] },
  { id:4, name:'Dr. Vikram Malhotra', spec:'Orthopedics', fee:600, avail:false, avatar:'👨‍⚕️', exp:'12 yrs', rating:4.6, slots:['10:00','10:30','11:30','3:30','4:30'] },
  { id:5, name:'Dr. Simran Bedi', spec:'Dermatology', fee:500, avail:true, avatar:'👩‍⚕️', exp:'7 yrs', rating:4.8, slots:['9:00','9:30','10:30','2:00','2:30','3:00'] },
  { id:6, name:'Dr. Navneet Gill', spec:'General Medicine', fee:300, avail:true, avatar:'👨‍⚕️', exp:'9 yrs', rating:4.5, slots:['9:00','10:00','11:00','2:00','4:00','5:00'] },
];

export const patients = [
  { id:'P001', name:'Rajveer Singh', age:34, gender:'Male', blood:'B+', phone:'98765 43210', lastVisit:'2026-03-10', condition:'Hypertension', doctor:'Dr. Harjot Singh' },
  { id:'P002', name:'Sunita Sharma', age:28, gender:'Female', blood:'O+', phone:'91234 56789', lastVisit:'2026-03-18', condition:'Diabetes Type 2', doctor:'Dr. Amandeep Kaur' },
  { id:'P003', name:'Arjun Malhotra', age:7, gender:'Male', blood:'A+', phone:'97654 32109', lastVisit:'2026-03-20', condition:'Viral Fever', doctor:'Dr. Priya Sharma' },
  { id:'P004', name:'Gurpreet Kaur', age:52, gender:'Female', blood:'AB+', phone:'99887 76543', lastVisit:'2026-03-22', condition:'Knee Pain', doctor:'Dr. Vikram Malhotra' },
  { id:'P005', name:'Manish Bhatia', age:41, gender:'Male', blood:'O−', phone:'95551 23456', lastVisit:'2026-03-25', condition:'Acne & Eczema', doctor:'Dr. Simran Bedi' },
];

export const appointments = [
  { id:'A001', patient:'Rajveer Singh', doctor:'Dr. Harjot Singh', spec:'Cardiology', date:'2026-03-28', time:'10:30', status:'confirmed', fee:700, token:'TKN-1042' },
  { id:'A002', patient:'Sunita Sharma', doctor:'Dr. Amandeep Kaur', spec:'General Medicine', date:'2026-03-28', time:'9:30', status:'waiting', fee:300, token:'TKN-1043' },
  { id:'A003', patient:'Arjun Malhotra', doctor:'Dr. Priya Sharma', spec:'Pediatrics', date:'2026-03-29', time:'11:00', status:'confirmed', fee:400, token:'TKN-1044' },
  { id:'A004', patient:'Gurpreet Kaur', doctor:'Dr. Vikram Malhotra', spec:'Orthopedics', date:'2026-03-30', time:'10:00', status:'pending', fee:600, token:'TKN-1045' },
  { id:'A005', patient:'Manish Bhatia', doctor:'Dr. Simran Bedi', spec:'Dermatology', date:'2026-04-01', time:'9:00', status:'confirmed', fee:500, token:'TKN-1046' },
];

export const medicines = [
  { id:'M001', name:'Paracetamol 500mg', category:'Analgesic', stock:245, price:2.5, expiry:'2027-06', supplier:'Sun Pharma', low: false },
  { id:'M002', name:'Amoxicillin 250mg', category:'Antibiotic', stock:18, price:8, expiry:'2026-09', supplier:'Cipla', low: true },
  { id:'M003', name:'Metformin 500mg', category:'Antidiabetic', stock:132, price:5, expiry:'2027-02', supplier:'Dr. Reddy', low: false },
  { id:'M004', name:'Atorvastatin 10mg', category:'Cardiac', stock:9, price:12, expiry:'2026-07', supplier:'Pfizer', low: true },
  { id:'M005', name:'Cetirizine 10mg', category:'Antihistamine', stock:300, price:3, expiry:'2027-11', supplier:'Abbott', low: false },
  { id:'M006', name:'Omeprazole 20mg', category:'Antacid', stock:76, price:6, expiry:'2026-12', supplier:'Sun Pharma', low: false },
];

export const bills = [
  { id:'B001', patient:'Rajveer Singh', date:'2026-03-28', items:[{name:'Consultation',amt:700},{name:'ECG',amt:300},{name:'Medicines',amt:150}], status:'paid', method:'UPI' },
  { id:'B002', patient:'Sunita Sharma', date:'2026-03-28', items:[{name:'Consultation',amt:300},{name:'Blood Test',amt:500}], status:'pending', method:'' },
  { id:'B003', patient:'Arjun Malhotra', date:'2026-03-20', items:[{name:'Consultation',amt:400},{name:'Medicines',amt:80}], status:'paid', method:'Cash' },
];
