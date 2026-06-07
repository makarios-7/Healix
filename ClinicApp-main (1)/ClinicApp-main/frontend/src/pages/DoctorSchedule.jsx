import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaHome, FaRegClock, FaBrain, FaThLarge, FaUserCircle, 
  FaBell, FaPlus, FaChevronRight
} from "react-icons/fa";

export default function DoctorSchedule() {
  const navigate = useNavigate();
  
  // حالة اليوم النشط في الـ Calendar العلوي (الافتراضي السبت 30)
  const [selectedDay, setSelectedDay] = useState(30);

  // أيام الأسبوع المعروضة في الكاروسيل العلوي المطابق للتصميم
  const weekDays = [
    { name: "MON", num: 25 },
    { name: "TUE", num: 26 },
    { name: "WED", num: 27 },
    { name: "THU", num: 28 },
    { name: "FRI", num: 29 },
    { name: "SAT", num: 30 }, // اليوم الحالي في الصورة
    { name: "SUN", num: 31 },
    { name: "MON", num: 1 },
    { name: "TUE", num: 2 },
    { name: "WED", num: 3 },
    { name: "THU", num: 4 },
    { name: "FRI", num: 5 },
    { name: "SAT", num: 6 },
    { name: "SUN", num: 7 }
  ];

  // المواعيد القادمة لليوم المحدد
  const upcomingAppointments = [
    { id: 1, time: "3:24 AM", name: "Unknown Patient", type: "Consultation", status: "CONFIRMED" },
    { id: 2, time: "3:24 AM", name: "Unknown Patient", type: "Consultation", status: "CONFIRMED" }
  ];

  // الاستشارات السابقة
  const pastConsultations = [
    { id: 3, time: "08:00 AM", name: "Elena Rodriguez", type: "Follow-up Lab Results • 15 mins", status: "COMPLETED" }
  ];

  return (
    <div className="min-h-screen bg-[#F4F8FA] text-slate-800 font-sans flex flex-col justify-between pb-20">
      
      <div>
        {/* 1. البار العلوي الموحد للنظام مع الـ Navigation Bar المدمج */}
        <header className="sticky top-0 z-40 bg-white border-b border-slate-100 px-6 py-2.5 flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm">
          
          {/* الجزء الأيسر: الشعار */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
            <div className="flex items-center gap-3">
              <span 
                onClick={() => navigate("/doctor-home")} 
                className="text-[#0B8ED9] font-black text-xl tracking-tight flex items-center gap-2 cursor-pointer"
              >
                <span className="w-2 h-6 bg-[#0B8ED9] rounded-full inline-block"></span> Healix
              </span>
            </div>
            
            {/* أزرار سريعة للموبايل */}
            <div className="flex items-center gap-2 md:hidden">
              <button className="p-2 text-slate-400 hover:text-slate-600 relative">
                <FaBell size={18} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <div 
                onClick={() => navigate("/doctor-profile")} 
                className="w-8 h-8 bg-[#0B8ED9] text-white font-bold rounded-lg flex items-center justify-center text-xs shadow-sm cursor-pointer"
              >
                DR
              </div>
            </div>
          </div>

          {/* الجزء الأوسط: الـ Navigation Bar المدمج والمربوط بالمسارات الفعلية */}
          <nav className="flex items-center justify-center bg-slate-50 p-1 rounded-xl border border-slate-100/80 w-full md:w-auto max-w-md md:max-w-none overflow-x-auto whitespace-nowrap">
            
            <button 
              onClick={() => navigate("/doctor-home")}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide text-slate-400 hover:text-slate-600 transition-all"
            >
              <FaHome size={14} />
              <span>Home</span>
            </button>

            {/* زر الـ Schedule هو النشط هنا */}
            <button 
              onClick={() => navigate("/doctor-schedule")}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide bg-white text-[#0B8ED9] shadow-sm transition-all"
            >
              <FaRegClock size={14} />
              <span>Schedule</span>
            </button>

            <button 
              onClick={() => navigate("/drive-ai")}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide text-slate-400 hover:text-slate-600 transition-all"
            >
              <FaBrain size={14} />
              <span>Drive AI</span>
            </button>

            <button 
              onClick={() => navigate("/doctor-records")}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide text-slate-400 hover:text-slate-600 transition-all"
            >
              <FaThLarge size={14} />
              <span>Records</span>
            </button>

            <button 
              onClick={() => navigate("/doctor-profile")}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide text-slate-400 hover:text-slate-600 transition-all"
            >
              <FaUserCircle size={14} />
              <span>Profile</span>
            </button>
          </nav>
          
          {/* الجزء الأيمن: شاشات الديسكتوب */}
          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-slate-600 relative">
              <FaBell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div 
              onClick={() => navigate("/doctor-profile")} 
              className="flex items-center gap-2 border-l pl-4 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <div className="w-8 h-8 bg-[#0B8ED9] text-white font-bold rounded-lg flex items-center justify-center text-xs shadow-sm">DR</div>
              <span className="text-xs font-bold text-slate-600 hidden lg:inline">Dr. Julian Sterling</span>
            </div>
          </div>
        </header>

        {/* 2. محتوى الصفحة الرئيسي للجدول اليومي */}
        <main className="max-w-[1400px] mx-auto px-6 pt-6 space-y-6">
          
          {/* عنوان الصفحة وعدد الحالات الفعلي */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">Daily Schedule</h1>
              <p className="text-xs font-medium text-slate-400 mt-0.5">You have 8 consultations scheduled for 30/5.</p>
            </div>
            {/* أزرار الفلترة وإضافة فترة جديدة */}
            <div className="flex items-center gap-2">
              <button className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all">
                Filter
              </button>
              <button className="px-4 py-2 bg-[#00BDD6] hover:bg-[#00a3b8] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md transition-all">
                <FaPlus size={10} /> New Slot
              </button>
            </div>
          </div>

          {/* 3. كاروسيل أيام الأسبوع (Calendar) */}
          <div className="flex items-center gap-2 bg-white border border-slate-100 rounded-2xl p-3 shadow-sm overflow-x-auto whitespace-nowrap scrollbar-none">
            {weekDays.map((day, idx) => {
              const isSelected = day.num === selectedDay;
              return (
                <div 
                  key={idx}
                  onClick={() => setSelectedDay(day.num)}
                  className={`flex flex-col items-center justify-center min-w-[55px] h-16 rounded-xl cursor-pointer transition-all ${
                    isSelected 
                      ? "bg-[#017E84] text-white shadow-md shadow-[#017E84]/20 font-black scale-105" 
                      : "hover:bg-slate-50 text-slate-700 font-bold"
                  }`}
                >
                  <span className={`text-[9px] tracking-wider uppercase opacity-70 ${isSelected ? "text-white" : "text-slate-400"}`}>{day.name}</span>
                  <span className="text-base mt-0.5">{day.num}</span>
                </div>
              );
            })}
          </div>

          {/* 4. كروت الإحصائيات الأربعة الجانبية (Grid متناسق تماماً) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Completed</span>
              <span className="text-2xl font-black text-[#017E84] block mt-1">124</span>
              <div className="w-full h-1 bg-slate-100 rounded-full mt-2 overflow-hidden">
                <div className="w-[65%] h-full bg-[#017E84]" />
              </div>
            </div>

            <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Confirmed</span>
              <span className="text-2xl font-black text-[#017E84] block mt-1">08</span>
              <div className="w-full h-1 bg-slate-100 rounded-full mt-2 overflow-hidden">
                <div className="w-[40%] h-full bg-[#017E84]" />
              </div>
            </div>

            <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Pending</span>
              <span className="text-2xl font-black text-amber-500 block mt-1">03</span>
              <div className="w-full h-1 bg-slate-100 rounded-full mt-2 overflow-hidden">
                <div className="w-[25%] h-full bg-amber-500" />
              </div>
            </div>

            <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Efficiency</span>
              <span className="text-2xl font-black text-slate-800 block mt-1">94%</span>
              <div className="w-full h-1 bg-slate-200 rounded-full mt-2" />
            </div>
          </div>

          {/* 5. قسم الحالات القادمة (Upcoming For Sat) */}
          <div className="space-y-3">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-1">Upcoming for Sat</span>
            <div className="space-y-2.5">
              {upcomingAppointments.map((app) => (
                <div 
                  key={app.id}
                  className="bg-white border border-slate-100 p-4 rounded-2xl flex items-center justify-between shadow-sm hover:bg-slate-50/60 cursor-pointer transition-all group"
                >
                  <div className="flex items-center gap-6">
                    <div className="text-left">
                      <p className="text-xs font-black text-slate-800">{app.time.split(' ')[0]}</p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase">{app.time.split(' ')[1]}</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800 group-hover:text-[#0B8ED9] transition-colors">{app.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-400 font-medium">{app.type}</span>
                        <span className="bg-[#E6F8F9] text-[#017E84] text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">{app.status}</span>
                      </div>
                    </div>
                  </div>
                  <FaChevronRight className="text-slate-300 group-hover:text-slate-500 transition-colors" size={12} />
                </div>
              ))}
            </div>
          </div>

          {/* 6. قسم الاستشارات السابقة (Past Consultations) */}
          <div className="space-y-3 pt-2">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-1">Past Consultations</span>
            <div className="space-y-2.5">
              {pastConsultations.map((app) => (
                <div 
                  key={app.id}
                  className="bg-white border border-slate-50 p-4 rounded-2xl flex items-center justify-between shadow-sm opacity-80 hover:opacity-100 cursor-pointer transition-all group"
                >
                  <div className="flex items-center gap-6">
                    <div className="text-left">
                      <p className="text-xs font-black text-slate-500">{app.time.split(' ')[0]}</p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase">{app.time.split(' ')[1]}</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-700">{app.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-400 font-medium">{app.type}</span>
                        <span className="bg-slate-100 text-slate-500 text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">{app.status}</span>
                      </div>
                    </div>
                  </div>
                  <FaChevronRight className="text-slate-300" size={12} />
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>

    </div>
  );
}