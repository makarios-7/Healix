import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaHome, FaRegClock, FaBrain, FaThLarge, FaUserCircle, 
  FaBell, FaSearch 
} from "react-icons/fa";

export default function DoctorRecords() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("Recently Visited");
  const [searchQuery, setSearchQuery] = useState("");

  // فلاتر التصفية كما تظهر في الصورة
  const filters = ["Recently Visited", "Alphabetical", "Urgent Review"];

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans flex flex-col justify-between pb-20">
      
      <div>
        {/* البار العلوي الموحد للنظام مع الـ Navigation Bar المدمج المطابق لصفحة الـ Home */}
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

            <button 
              onClick={() => navigate("/doctor-home")}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide text-slate-400 hover:text-slate-600 transition-all"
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

            {/* هنا الـ Records هي الصفحة الحالية النشطة */}
            <button 
              onClick={() => navigate("/doctor-records")}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide bg-white text-[#0B8ED9] shadow-sm transition-all"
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

        {/* محتوى الصفحة الرئيسي */}
        <main className="max-w-[1400px] mx-auto px-6 pt-6 space-y-6">
          
          {/* حقل البحث العلوي */}
          <div className="relative w-full">
            <span className="absolute inset-y-0 left-4 flex items-center text-slate-400">
              <FaSearch size={14} />
            </span>
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, ID, or condition"
              className="w-full bg-[#F8FAFC] border border-slate-100/80 rounded-xl pl-11 pr-4 py-3 text-sm font-medium outline-none focus:ring-2 ring-[#0B8ED9]/10 transition-all placeholder-slate-400 shadow-inner"
            />
          </div>

          {/* أزرار الفلترة الملحقة */}
          <div className="flex flex-wrap gap-2.5">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide border transition-all ${
                  activeFilter === filter 
                    ? "bg-[#015151] border-[#015151] text-white shadow-sm" 
                    : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* الكروت الإحصائية العلوية (Grid المتجاوب والمطابق للصورة) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            
            {/* كارت إجمالي المرضى - لون لبني مائل للاخضر الفاتح */}
            <div className="bg-[#E6F7F8] border border-[#D0F1F2]/60 p-5 rounded-2xl shadow-sm">
              <span className="text-[10px] font-black text-[#017E84] uppercase tracking-wider block">Total Patients</span>
              <span className="text-3xl font-black text-[#015151] block mt-2">1,284</span>
            </div>

            {/* كارت الحالات العاجلة - لون وردي/أحمر خفيف جداً */}
            <div className="bg-[#FFEAEA] border border-[#FFD5D5]/60 p-5 rounded-2xl shadow-sm">
              <span className="text-[10px] font-black text-rose-600 uppercase tracking-wider block">Urgent Action</span>
              <span className="text-3xl font-black text-rose-700 block mt-2">12</span>
            </div>

          </div>

          {/* قسم الحالات النشطة */}
          <div className="space-y-4 pt-4">
            <h3 className="text-sm font-black text-slate-800 tracking-wide">Active Cases</h3>
            
            {/* عرض حالة عدم وجود مرضى بداخل المنتصف */}
            <div className="flex flex-col items-center justify-center py-28 text-center">
              <p className="text-sm font-bold text-slate-400 bg-slate-50/50 px-6 py-3 rounded-2xl border border-slate-50">
                No patients found
              </p>
            </div>
          </div>

        </main>
      </div>

    </div>
  );
}