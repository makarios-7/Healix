import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaHome, FaRegClock, FaBrain, FaThLarge, FaUserCircle, 
  FaBell, FaChevronLeft, FaSignOutAlt, FaShieldAlt, FaCheckCircle,
  FaChevronRight, FaFlask
} from "react-icons/fa";

export default function DoctorProfile() {
  const navigate = useNavigate();
  const [toastMessage, setToastMessage] = useState("");
  const [doctorInfo, setDoctorInfo] = useState({
    name: "Dr. Julian Sterling",
    title: "Chief Cardiologist",
    hospital: "St. Mary's Hospital",
    initials: "JS",
    practiceHours: { weekday: "08:00 AM - 05:00 PM", saturday: "09:00 AM - 01:00 PM" },
    preferences: { urgentAlerts: true, faceId: true }
  });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 4000);
  };

  return (
    <div className="min-h-screen bg-[#F4F8FA] text-slate-800 font-sans pb-24 relative">
      
      {/* البار العلوي الموحد */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-100 px-6 py-2.5 flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm">
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/doctor-home")} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
              <FaChevronLeft size={16} />
            </button>
            <span className="text-[#0B8ED9] font-black text-xl tracking-tight flex items-center gap-2 cursor-pointer" onClick={() => navigate("/doctor-home")}>
              <span className="w-2 h-6 bg-[#0B8ED9] rounded-full inline-block"></span> Healix
            </span>
          </div>
        </div>

        {/* الـ Navigation Bar الموحد */}
        <nav className="flex items-center justify-center bg-slate-50 p-1 rounded-xl border border-slate-100/80 w-full md:w-auto max-w-md md:max-w-none overflow-x-auto whitespace-nowrap">
          <button onClick={() => navigate("/doctor-home")} className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide text-slate-400 hover:text-slate-600">
            <FaHome size={14} /> <span>Home</span>
          </button>
          
          <button onClick={() => navigate("/doctor-home")} className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide text-slate-400 hover:text-slate-600">
            <FaRegClock size={14} /> <span>Schedule</span>
          </button>
          
          <button onClick={() => navigate("/doctor-home")} className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide text-slate-400 hover:text-slate-600">
            <FaBrain size={14} /> <span>Drive AI</span>
          </button>
          
          <button onClick={() => navigate("/doctor-home")} className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide text-slate-400 hover:text-slate-600">
            <FaThLarge size={14} /> <span>Records</span>
          </button>
          
          <button onClick={() => navigate("/doctor-profile")} className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide bg-white text-[#0B8ED9] shadow-sm">
            <FaUserCircle size={14} /> <span>Profile</span>
          </button>
        </nav>

        {/* الجزء الأيمن: أزرار التحكم مضافة هنا بناءً على الـ Screenshot */}
        <div className="flex items-center gap-3">
          {/* زر تسجيل الخروج العلوي المطابق للصورة الأولى */}
          <button 
            onClick={() => { localStorage.removeItem("token"); showToast("Logged out!"); navigate("/"); }} 
            className="p-2 text-orange-500 hover:bg-orange-50 rounded-lg transition-colors group relative"
            title="Log Out"
          >
            <FaSignOutAlt size={18} className="rotate-180" />
            <span className="absolute top-10 right-0 bg-slate-800 text-white text-[10px] px-2 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Log Out
            </span>
          </button>

          <button className="p-2 text-slate-400 hover:text-slate-600 relative">
            <FaBell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          <div className="flex items-center gap-2 border-l pl-3">
            <div className="w-8 h-8 bg-[#0B8ED9] text-white font-bold rounded-lg flex items-center justify-center text-xs shadow-sm">DR</div>
          </div>
        </div>
      </header>

      {/* محتوى البروفايل العريض مطابق تماماً للـ Layout */}
      <main className="max-w-[1200px] mx-auto px-6 pt-8 space-y-6 animate-in fade-in duration-300">
        
        {/* كارت الطبيب التعريفي المبسط */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-slate-900 text-white rounded-full flex items-center justify-center font-black text-xl shadow-inner">
            {doctorInfo.initials}
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900 leading-none">{doctorInfo.name}</h2>
            <p className="text-xs font-bold text-slate-400 mt-1.5">{doctorInfo.title} • {doctorInfo.hospital}</p>
          </div>
        </div>

        {/* الصف العلوي: كروت الستيتس الحيوية */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* كارت السكيورتي اللبني */}
          <div className="bg-[#00BCD4] text-white p-6 rounded-2xl shadow-sm flex flex-col justify-between min-h-[140px]">
            <div className="flex items-center gap-2 opacity-90">
              <FaShieldAlt size={16} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Security Status</span>
            </div>
            <div>
              <h3 className="text-xl font-black tracking-wide leading-tight">Biometrics<br />Active</h3>
            </div>
          </div>

          {/* كارت الـ Lab Reports */}
          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm flex flex-col justify-between min-h-[140px]">
            <div className="flex items-center gap-2 text-amber-600">
              <FaFlask size={14} />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Lab Reports</span>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-800 tracking-wide leading-tight">Daily<br />Summary</h3>
            </div>
          </div>
        </div>

        {/* قسم ساعات العمل Practice Hours مع الأسهم التوجيهية */}
        <div className="space-y-3">
          <h4 className="text-xs font-black text-slate-700 uppercase tracking-wider ml-1 flex items-center gap-2">
            <FaRegClock className="text-slate-400" size={13} /> Practice Hours
          </h4>
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm divide-y divide-slate-50 overflow-hidden">
            <div className="p-5 flex justify-between items-center hover:bg-slate-50/50 cursor-pointer transition-colors">
              <div>
                <span className="text-sm font-bold text-slate-800 block">Monday – Friday</span>
                <span className="text-xs text-slate-400 font-medium mt-0.5">{doctorInfo.practiceHours.weekday}</span>
              </div>
              <FaChevronRight className="text-slate-300" size={12} />
            </div>
            <div className="p-5 flex justify-between items-center hover:bg-slate-50/50 cursor-pointer transition-colors">
              <div>
                <span className="text-sm font-bold text-slate-800 block">Saturday</span>
                <span className="text-xs text-slate-400 font-medium mt-0.5">{doctorInfo.practiceHours.saturday}</span>
              </div>
              <FaChevronRight className="text-slate-300" size={12} />
            </div>
          </div>
        </div>

        {/* قسم التفضيلات والأمان Preferences مع الـ Toggle Switches */}
        <div className="space-y-3">
          <h4 className="text-xs font-black text-slate-700 uppercase tracking-wider ml-1 flex items-center gap-2">
            ⚙️ Preferences
          </h4>
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-5 space-y-6">
            
            {/* التفضيل الأول: Urgent Patient Alerts */}
            <div className="flex items-center justify-between">
              <div>
                <h5 className="text-sm font-bold text-slate-800">Urgent Patient Alerts</h5>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Override Silent Mode</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={doctorInfo.preferences.urgentAlerts} 
                  onChange={(e) => setDoctorInfo({ 
                    ...doctorInfo, 
                    preferences: { ...doctorInfo.preferences, urgentAlerts: e.target.checked } 
                  })}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#00BCD4]"></div>
              </label>
            </div>

            {/* التفضيل الثاني: FaceID / Biometrics */}
            <div className="flex items-center justify-between">
              <div>
                <h5 className="text-sm font-bold text-slate-800">FaceID / Biometrics</h5>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Required for sensitive records</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={doctorInfo.preferences.faceId} 
                  onChange={(e) => setDoctorInfo({ 
                    ...doctorInfo, 
                    preferences: { ...doctorInfo.preferences, faceId: e.target.checked } 
                  })}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#00BCD4]"></div>
              </label>
            </div>

            {/* الخيار الثالث التوجيهي: Lab Report Prefs */}
            <div className="flex items-center justify-between border-t border-slate-50 pt-4 cursor-pointer hover:opacity-80 transition-opacity">
              <div>
                <h5 className="text-sm font-bold text-slate-800">Lab Report Prefs</h5>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Automated delivery settings</p>
              </div>
              <FaChevronRight className="text-slate-300" size={12} />
            </div>

          </div>
        </div>

        {/* أزرار اختيار التوقيت السفلي (Real-time & End of Day) */}
        <div className="grid grid-cols-2 gap-3 pt-4">
          <button className="py-3 bg-white border border-slate-100 text-slate-500 font-bold text-xs rounded-xl shadow-sm hover:bg-slate-50 transition-colors text-center">
            Real-time
          </button>
          <button className="py-3 bg-[#00BCD4] text-white font-bold text-xs rounded-xl shadow-sm hover:opacity-95 transition-opacity text-center">
            End of Day
          </button>
        </div>

      </main>

      {/* إشعار الـ Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs font-bold px-6 py-3.5 rounded-xl shadow-2xl flex items-center gap-2 z-[100]">
          <FaCheckCircle className="text-emerald-400" /> {toastMessage}
        </div>
      )}
    </div>
  );
}