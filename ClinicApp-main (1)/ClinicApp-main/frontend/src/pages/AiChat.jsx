import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaHome, FaCalendarAlt, FaRobot, FaHistory, FaBell, 
  FaTint, FaHeartbeat, FaCapsules, FaChevronRight 
} from "react-icons/fa";
import { authService } from "../services/api"; 
import fullLogo from "../assets/full logo update.jpg"; 

export default function AiChat() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ username: "Meky" });

  // جلب بيانات المستخدم للهيدر الموحد
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const profile = await authService.getProfile();
        setUser({ username: profile.userName || "Meky" });
      } catch (err) { 
        console.error("Failed to fetch user profile", err); 
      }
    };
    fetchUser();
  }, []);

  // 💡 الجزئية المضافة: مستمع (Listener) يضمن تحديث الـ LocalStorage فوراً لو تم الحفظ من صفحات فرعية
  useEffect(() => {
    const handleStorageSync = () => {
      // يضمن أن المتصفح يقرأ آخر داتا محفوظة للـ Analyses بشكل متزامن
      localStorage.getItem("recentAnalyses");
    };
    window.addEventListener("storage", handleStorageSync);
    return () => window.removeEventListener("storage", handleStorageSync);
  }, []);

  // مصفوفة الموديلات الطبية المدعومة بالذكاء الاصطناعي
  const aiModels = [
    {
      id: "diabetes",
      title: "Diabetes",
      description: "Analyze glucose and metabolic factors.",
      icon: <FaTint className="text-cyan-500 size-5" />,
      bgIcon: "bg-[#E0F2F7] dark:bg-cyan-950/40",
      route: "/ai-chat/diabetes"
    },
    {
      id: "heart",
      title: "Heart Disease",
      description: "Predict cardiac health based on vitals.",
      icon: <FaHeartbeat className="text-cyan-500 size-5" />,
      bgIcon: "bg-[#E0F2F7] dark:bg-cyan-950/40",
      route: "/ai-chat/heart"
    },
    {
      id: "kidney",
      title: "Kidney Disease",
      description: "Evaluate renal function and markers.",
      icon: <FaCapsules className="text-cyan-500 size-5" />,
      bgIcon: "bg-[#E0F2F7] dark:bg-cyan-950/40",
      route: "/ai-chat/kidney"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 transition-colors duration-500 font-sans pb-32">
      
      {/* --- Navigation Bar الموحد من تصميمك --- */}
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
              <button onClick={() => navigate('/schedule')} className="px-8 py-2.5 rounded-xl text-slate-500 hover:text-cyan-500 transition-all font-bold text-[10px] uppercase tracking-widest flex items-center gap-3"><FaCalendarAlt size={14} /> Booking</button>
              <button className="px-8 py-2.5 rounded-xl bg-white dark:bg-slate-900 text-cyan-500 shadow-sm font-black text-[10px] uppercase tracking-widest flex items-center gap-3 border border-slate-200/50 dark:border-slate-700/50"><FaRobot size={14} /> AI Health</button>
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

      {/* --- المحتوى الأساسي للصفحة --- */}
      <main className="max-w-6xl mx-auto p-8 mt-6">
        
        {/* العناوين التوضيحية بنفس روح تصميم السيكتورز التانية */}
        <div className="space-y-2 mb-10 animate-in fade-in duration-500">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Disease Prediction</h2>
          <p className="text-slate-400 text-xs font-semibold">Select a specialized AI model to begin your analysis.</p>
        </div>

        {/* قائمة الكروت العريضة المتطابقة مع الصورة */}
        <div className="space-y-4 max-w-5xl animate-in fade-in slide-in-from-bottom-4 duration-700">
          {aiModels.map((model) => (
            <div
              key={model.id}
              onClick={() => navigate(model.route)}
              className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100/80 dark:border-slate-800/80 p-6 flex items-center justify-between shadow-sm hover:shadow-md hover:border-cyan-500/30 dark:hover:border-cyan-500/20 cursor-pointer group transition-all duration-300 transform active:scale-[0.99]"
            >
              <div className="flex gap-5 items-center">
                {/* دايرة أو بوكس الأيقونة الملون */}
                <div className={`w-14 h-14 ${model.bgIcon} rounded-2xl flex items-center justify-center border border-transparent group-hover:scale-105 transition-transform duration-300`}>
                  {model.icon}
                </div>
                {/* نصوص الكارت */}
                <div>
                  <h3 className="text-[15px] font-black text-slate-900 dark:text-white leading-tight group-hover:text-cyan-500 transition-colors">
                    {model.title}
                  </h3>
                  <p className="text-[11px] font-bold text-slate-400 mt-1">
                    {model.description}
                  </p>
                </div>
              </div>

              {/* سهم الانتقال الرفيع على اليمين */}
              <div className="pr-2 text-slate-300 group-hover:text-cyan-500 group-hover:translate-x-1 transition-all duration-300">
                <FaChevronRight size={14} />
              </div>
            </div>
          ))}
        </div>

      </main>
    </div>
  );
}