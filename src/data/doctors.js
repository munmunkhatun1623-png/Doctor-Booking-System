
const SPECIALTIES = [
  'Cardiologist',
  'Dermatologist',
  'Pediatrician',
  'Neurologist',
  'Orthopedic',
  'Dentist',
  'ENT Specialist',
  'General Physician'
]

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
]
 
function formatDate(d) {
  return d.toISOString().split('T')[0]
}

function seededPick(seed, arr, count) {
  const picked = []
  let s = seed

  for (let i = 0; i < arr.length && picked.length < count; i++) {
    s = (s * 9301 + 49297) % 233280
    if (s / 233280 > 0.35) picked.push(arr[i])
  }

  return picked.length ? picked : arr.slice(0, 3)
}

function buildAvailability(doctorSeed) {
  const availability = {}
  const today = new Date()

  for (let i = 0; i < 6; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    availability[formatDate(d)] = seededPick(doctorSeed + i, TIME_SLOTS, 12)
  }

  return availability
}

const RAW = [
  {
    name: 'Dr. Rahul Sen',
    specialty: SPECIALTIES[0],
    experience: 14,
    fee: 900,
    rating: 4.9,
    location: 'Salt Lake, Kolkata',
    photo:  "/images/doctors/rahul.jpg",
  },
  {
    name: 'Dr. Sneha Mukherjee',
    specialty: SPECIALTIES[1],
    experience: 9,
    fee: 700,
    rating: 4.8,
    location: 'Park Street, Kolkata',
    photo:  "/images/doctors/sneha.jpg",
  },
  {
    name: 'Dr. Amit Chatterjee',
    specialty: SPECIALTIES[2],
    experience: 16,
    fee: 600,
    rating: 4.9,
    location: 'Ballygunge, Kolkata',
    photo: "/images/doctors/amit.jpg",
  },
  {
    name: 'Dr. Ishita Roy',
    specialty: SPECIALTIES[3],
    experience: 12,
    fee: 1500,
    rating: 4.7,
    location: 'New Town, Kolkata',
    photo: "/images/doctors/ishita.jpg",
  },
  {
    name: 'Dr. Karan Malhotra',
    specialty: SPECIALTIES[4],
    experience: 11,
    fee: 1000,
    rating: 4.6,
    location: 'Howrah',
    photo: "/images/doctors/karan.jpg",
  },
  {
    name: 'Dr. Riya Kapoor',
    specialty: SPECIALTIES[5],
    experience: 7,
    fee: 500,
    rating: 4.8,
    location: 'Behala, Kolkata',
    photo: "/images/doctors/riya.jpg",
  },
  {
    name: 'Dr. Saurabh Das',
    specialty: SPECIALTIES[6],
    experience: 15,
    fee: 800,
    rating: 4.7,
    location: 'Dum Dum, Kolkata',
    photo:  "/images/doctors/saurabh.jpg",
  },
  {
    name: 'Dr. Pooja Verma',
    specialty: SPECIALTIES[7],
    experience: 10,
    fee: 500,
    rating: 4.6,
    location: 'Garia, Kolkata',
    photo: "/images/doctors/pooja.jpg",
  },
  {
    name: 'Dr. Aditya Bose',
    specialty: SPECIALTIES[0],
    experience: 18,
    fee: 1200,
    rating: 4.9,
    location: 'Alipore, Kolkata',
    photo: "/images/doctors/aditya.jpg"
  },
 {
  name: 'Dr. Nandini Ghosh',
  specialty: SPECIALTIES[2],
  experience: 13,
  fee: 650,
  rating: 4.8,
  location: 'Jadavpur, Kolkata',
  photo: "/images/doctors/nandini.jpg"
}
]

export const doctors = RAW.map((doc, idx) => ({
  id: `doc-${idx + 1}`,
  ...doc,
  bio: `${doc.name} is an experienced ${doc.specialty.toLowerCase()} with ${doc.experience}+ years of practice, dedicated to patient-first, evidence-based care.`,
  availability: buildAvailability(idx + 1)
}))

export const specialties = SPECIALTIES
