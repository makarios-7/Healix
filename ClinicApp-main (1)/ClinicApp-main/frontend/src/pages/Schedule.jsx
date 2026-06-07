import { useState, useEffect } from "react";
import { 
  FaStar, FaUserCircle, FaChevronLeft, FaChevronRight, FaCalendarCheck,
  FaSearch, FaBell, FaHome, FaRobot, FaHistory, FaCommentDots, FaCalendarAlt,
  FaSun, FaCloudSun, FaMoon, FaCheckCircle, FaMapMarkerAlt, FaClock, FaPlusSquare
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/api"; 
import { useAppointments } from "../context/AppointmentContext";
import fullLogo from "../assets/full logo update.jpg"; 

// --- 1. المكون الفرعي المطور للحجز (BookingStep) ---
function BookingStep({ doctor, onBack }) {
  const navigate = useNavigate();
  
  // استهلاك دالة الإضافة الفورية من الكونتكس
  const { addAppointment } = useAppointments();
  
  const [selectedDate, setSelectedDate] = useState(14);
  const [selectedSlot, setSelectedSlot] = useState("10:00 AM");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  // السلوتس المتاحة مقسمة حسب فترات اليوم
  const timeSlots = {
    morning: ["09:00 AM", "09:30 AM", "10:00 AM", "11:00 AM"],
    afternoon: ["01:00 PM", "01:30 PM", "02:00 PM", "03:30 PM", "04:00 PM"],
    evening: ["06:00 PM", "06:30 PM", "07:00 PM"]
  };

  const handleConfirmBooking = async () => {
    // 1. تحويل الوقت المختار (مثال: "10:00 AM") إلى ساعات ودقائق حقيقية لضبط كائن التاريخ
    const [time, modifier] = selectedSlot.split(" ");
    let [hours, minutes] = time.split(":");
    if (hours === "12") hours = "00";
    if (modifier === "PM") hours = parseInt(hours, 10) + 12;

    // 2. إنشاء كائن تاريخ حقيقي كامل مبني على اليوم والساعة المحددين (مايو 2026)
    const exactAppointmentDate = new Date(2026, 4, selectedDate, hours, minutes);

    // 3. تجهيز البيانات وإرسالها كاملة للـ Context
    const appointmentData = {
      doctorName: doctor.name,
      doctorImg: "https://i.pravatar.cc/150?u=" + doctor.id,
      spec: doctor.specialty,
      // بنبعت التاريخ بصيغة ISO كاملة أو كائن التاريخ نفسه علشان الـ Context يعرف يقراه ديناميكياً
      appointmentDate: exactAppointmentDate.toISOString(),
      date: exactAppointmentDate, 
      time: selectedSlot,
      status: "Scheduled"
    };

    if (addAppointment) {
      await addAppointment(appointmentData);
    }

    // إظهار نافذة النجاح المخصصة
    setShowSuccessModal(true);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      
      {/* دكتور Info Card */}
      <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 flex items-center justify-between border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="flex gap-4 items-center">
          <div className="w-14 h-14 bg-cyan-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-cyan-100 dark:shadow-none">
            <FaUserCircle size={30} />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white leading-none">{doctor.name}</h3>
            <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">{doctor.specialty} • 12 years exp.</p>
            <div className="flex items-center gap-1 mt-1">
              <FaStar className="text-yellow-400 size-3" />
              <span className="text-[10px] font-black dark:text-white">{doctor.rating} <span className="text-slate-400 font-normal">({doctor.reviews} reviews)</span></span>
            </div>
          </div>
        </div>
        <div className="bg-[#E0F7FA] dark:bg-blue-900/20 px-4 py-2 rounded-xl border border-[#B2EBF2] dark:border-blue-800">
          <span className="text-cyan-500 font-black text-sm">$45.00</span>
        </div>
      </div>

      {/* الكاليندر */}
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 p-8 shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <button onClick={onBack} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl hover:bg-slate-100 transition-colors">
            <FaChevronLeft className="text-slate-400 size-3" />
          </button>
          <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest">May 2026</h4>
          <button className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl hover:bg-slate-100 transition-colors">
            <FaChevronRight className="text-slate-400 size-3" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-3 mb-4 text-center text-[10px] font-black text-slate-400 uppercase tracking-wider">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => <div key={d}>{d}</div>)}
        </div>

        <div className="grid grid-cols-7 gap-3">
          {/* May 2026 يبدأ الجمعة أي 5 خانات فاضية */}
          <div className="col-span-5"></div>
          {days.map(day => {
            const isSelected = day === selectedDate;
            const isBooked = day === 18 || day === 15;
            const isToday = day === 16;
            return (
              <button
                key={day}
                disabled={isBooked}
                onClick={() => setSelectedDate(day)}
                className={`h-12 rounded-2xl text-[11px] font-black transition-all flex items-center justify-center relative
                  ${isSelected ? 'bg-white text-slate-900 border-2 border-cyan-500 scale-105 shadow-sm ring-4 ring-cyan-500/10' : ''}
                  ${isBooked ? 'bg-[#FFEBEE] dark:bg-red-950/20 text-red-400 dark:text-red-400/40 cursor-not-allowed' : ''}
                  ${isToday && !isSelected ? 'bg-cyan-500 text-white shadow-md shadow-cyan-100 dark:shadow-none' : ''}
                  ${!isSelected && !isBooked && !isToday ? 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-cyan-500' : ''}
                `}
              >
                {day}
                {isSelected && <span className="absolute bottom-1 w-1 h-1 bg-cyan-500 rounded-full"></span>}
              </button>
            );
          })}
        </div>

        {/* دليل الألوان */}
        <div className="flex justify-center gap-6 mt-6 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-cyan-500 rounded-full"></span> Selected</div>
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#FFEBEE] rounded-full border border-red-100"></span> Booked</div>
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-slate-100 rounded-full"></span> Unavailable</div>
        </div>
      </div>

      {/* فترات اليوم واختيار الساعات المتاحة */}
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 p-8 shadow-sm space-y-6">
        
        {/* Morning */}
        <div className="space-y-3">
          <h5 className="text-xs font-black text-slate-800 dark:text-slate-200 flex items-center gap-2 uppercase tracking-wider"><FaSun className="text-amber-500" /> Morning</h5>
          <div className="flex flex-wrap gap-3">
            {timeSlots.morning.map(slot => (
              <button 
                key={slot} 
                onClick={() => setSelectedSlot(slot)}
                className={`px-5 py-3 rounded-2xl text-[11px] font-black border transition-all ${selectedSlot === slot ? 'border-cyan-500 bg-white text-cyan-500 ring-2 ring-cyan-500/10' : 'border-gray-100 dark:border-slate-800 text-slate-400 bg-gray-50/50 dark:bg-slate-800/30'}`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        {/* Afternoon */}
        <div className="space-y-3">
          <h5 className="text-xs font-black text-slate-800 dark:text-slate-200 flex items-center gap-2 uppercase tracking-wider"><FaCloudSun className="text-blue-400" /> Afternoon</h5>
          <div className="flex flex-wrap gap-3">
            {timeSlots.afternoon.map(slot => (
              <button 
                key={slot} 
                onClick={() => setSelectedSlot(slot)}
                className={`px-5 py-3 rounded-2xl text-[11px] font-black border transition-all ${selectedSlot === slot ? 'border-cyan-500 bg-white text-cyan-500 ring-2 ring-cyan-500/10' : 'border-gray-100 dark:border-slate-800 text-slate-400 bg-gray-50/50 dark:bg-slate-800/30'}`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        {/* Evening */}
        <div className="space-y-3">
          <h5 className="text-xs font-black text-slate-800 dark:text-slate-200 flex items-center gap-2 uppercase tracking-wider"><FaMoon className="text-indigo-500" /> Evening</h5>
          <div className="flex flex-wrap gap-3">
            {timeSlots.evening.map(slot => (
              <button 
                key={slot} 
                onClick={() => setSelectedSlot(slot)}
                className={`px-5 py-3 rounded-2xl text-[11px] font-black border transition-all ${selectedSlot === slot ? 'border-cyan-500 bg-white text-cyan-500 ring-2 ring-cyan-500/10' : 'border-gray-100 dark:border-slate-800 text-slate-400 bg-gray-50/50 dark:bg-slate-800/30'}`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        {/* الشريط السفلي للتنويه بالمعاد المختار */}
        <div className="bg-[#E0F7FA]/60 dark:bg-cyan-950/20 p-4 rounded-2xl border border-cyan-100 dark:border-cyan-900/40 flex items-center gap-3">
          <FaCalendarAlt className="text-cyan-500" size={14} />
          <p className="text-[11px] font-black text-cyan-800 dark:text-cyan-400 uppercase tracking-wider">
            Selected: <span className="underline decoration-2">May {selectedDate}, 2026 at {selectedSlot}</span>
          </p>
        </div>
      </div>

      {/* شريط التأكيد السفلي الموحد الثابت */}
      <div className="h-24"></div> 
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-4xl z-50">
        <button 
          onClick={handleConfirmBooking}
          className="w-full bg-cyan-500 hover:bg-slate-900 text-white p-5 rounded-[2rem] shadow-2xl shadow-cyan-500/20 hover:shadow-none flex items-center justify-center gap-3 active:scale-[0.98] transition-all"
        >
          <FaCalendarCheck size={14} />
          <span className="font-black text-xs uppercase tracking-[0.2em] italic">Confirm & Add to Calendar</span>
        </button>
      </div>

      {/* نافذة النجاح */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-6 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-8 w-full max-w-xl text-center shadow-2xl border border-slate-100 dark:border-slate-800 space-y-6 transform animate-in zoom-in-95 duration-300">
            
            <div className="w-16 h-16 bg-cyan-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg shadow-cyan-100 dark:shadow-none">
              <FaCheckCircle size={32} />
            </div>

            <div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">Booking Confirmed!</h3>
              <p className="text-xs font-medium text-slate-400 mt-1">Your appointment has been scheduled.</p>
            </div>

            {/* تفاصيل الكشف المستلمة */}
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-[2rem] text-left space-y-3 border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-bold text-xs">
                <FaUserCircle className="text-cyan-500" size={14} /> <span>{doctor.name}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-bold text-xs">
                <FaCalendarAlt className="text-cyan-500" size={14} /> <span>May {selectedDate}, 2026</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-bold text-xs">
                <FaClock className="text-cyan-500" size={14} /> <span>{selectedSlot}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-bold text-xs">
                <FaMapMarkerAlt className="text-cyan-500" size={14} /> <span>Healix Medical Center</span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <button 
                onClick={() => navigate('/home')} 
                className="w-full bg-cyan-500 hover:bg-slate-900 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-md active:scale-95 shadow-cyan-100 dark:shadow-none"
              >
                Add to Calendar
              </button>
              <button 
                onClick={() => navigate('/home')} 
                className="w-full bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 font-bold text-xs uppercase tracking-widest py-2 transition-all block"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- 2. المكون الأساسي لصفحة الـ Schedule ---
export default function Schedule() {
  const navigate = useNavigate();
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [user, setUser] = useState({ username: "Meky" });

  const doctors = [
    { id: 1, name: "Dr. Demo Doctor", specialty: "General Practice", rating: "4.9", reviews: "120" },
    { id: 2, name: "Dr. Sarah Ahmed", specialty: "Cardiologist", rating: "4.8", reviews: "85" }
  ];

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const profile = await authService.getProfile();
        setUser({ username: profile.userName || "Meky" });
      } catch (err) { console.error(err); }
    };
    fetchUser();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 transition-colors duration-500 font-sans pb-32">
      
      {/* Navigation Bar الموحد */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-800/60">
        <div className="max-w-[1400px] mx-auto px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-12">
            <img 
              src={fullLogo} 
              alt="Healix" 
              className="h-9 cursor-pointer transition-transform active:scale-95" 
              onClick={() => navigate('/home')} 
            />
            
            <nav className="hidden lg:flex items-center bg-slate-100/50 dark:bg-slate-800/50 p-1.5 rounded-2xl border border-slate-200/50 dark:border-slate-700/50">
              <button onClick={() => navigate('/home')} className="px-8 py-2.5 rounded-xl text-slate-500 hover:text-cyan-500 transition-all font-bold text-[10px] uppercase tracking-widest flex items-center gap-3"><FaHome size={14} /> Home</button>
              <button className="px-8 py-2.5 rounded-xl bg-white dark:bg-slate-900 text-cyan-500 shadow-sm font-black text-[10px] uppercase tracking-widest flex items-center gap-3 border border-slate-200/50 dark:border-slate-700/50"><FaCalendarAlt size={14} /> Booking</button>
              <button onClick={() => navigate('/ai-chat')} className="px-8 py-2.5 rounded-xl text-slate-500 hover:text-cyan-500 transition-all font-bold text-[10px] uppercase tracking-widest flex items-center gap-3"><FaRobot size={14} /> AI Health</button>
              <button onClick={() => navigate('/history')} className="px-8 py-2.5 rounded-xl text-slate-500 hover:text-cyan-500 transition-all font-bold text-[10px] uppercase tracking-widest flex items-center gap-3"><FaHistory size={14} /> History</button>
            </nav>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl text-slate-400 hover:text-cyan-500 transition-all border border-slate-200/50 dark:border-slate-700/50 group">
              <FaBell size={18} />
              <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
            </button>
            
            <div 
              onClick={() => navigate('/settings')}
              className="flex items-center gap-4 pl-6 border-l border-slate-200 dark:border-slate-800 cursor-pointer group"
            >
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-wider group-hover:text-cyan-500 transition-colors">{user.username}</p>
                <p className="text-[9px] font-bold text-cyan-500 uppercase">Premium Patient</p>
              </div>
              <div className="w-11 h-11 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center text-white font-black text-sm shadow-lg shadow-cyan-500/20 ring-2 ring-white dark:ring-slate-900 group-hover:scale-105 transition-transform">
                {user.username[0]}
              </div>
            </div>
          </div>
        </div>
      </header>

      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-800/60">
      </header>

      <main className="max-w-[1400px] mx-auto p-8">
        {selectedDoctor ? (
          <BookingStep doctor={selectedDoctor} onBack={() => setSelectedDoctor(null)} />
        ) : (
          <div className="space-y-8 animate-in fade-in duration-700">
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Find Your Specialist</h2>
              <p className="text-slate-500 text-sm font-medium">Browse through our verified medical experts.</p>
            </div>

            <div className="relative group max-w-4xl">
              <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-cyan-500 size-4" />
              <input type="text" placeholder="Search for doctors, specialties..." className="w-full bg-[#E0F2F7]/50 dark:bg-slate-900 border-none rounded-2xl py-5 pl-14 pr-6 text-sm outline-none focus:ring-2 ring-cyan-500/20 font-medium transition-all" />
            </div>

            <div className="space-y-6 max-w-6xl">
              {doctors.map((doc) => (
                <div key={doc.id} className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 p-8 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex gap-6 items-center">
                      <div className="w-16 h-16 bg-[#F0FDF4] dark:bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-50 dark:border-slate-700 shadow-sm"><FaUserCircle size={32} className="opacity-80 text-slate-400" /></div>
                      <div>
                        <h3 className="text-lg font-black text-slate-900 dark:text-white leading-none">{doc.name}</h3>
                        <p className="text-xs font-bold text-cyan-500 uppercase tracking-wide mt-1">{doc.specialty}</p>
                        <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase mt-2"><FaCommentDots /> {doc.reviews} Reviews</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-full border border-slate-50 dark:border-slate-700 shadow-sm"><FaStar className="text-yellow-400 size-3" /><span className="text-xs font-black">{doc.rating}</span></div>
                  </div>
                  <button onClick={() => setSelectedDoctor(doc)} className="w-full bg-cyan-500 hover:bg-slate-900 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-[0.15em] transition-all shadow-lg shadow-cyan-500/10 active:scale-[0.98]">Book Appointment</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}