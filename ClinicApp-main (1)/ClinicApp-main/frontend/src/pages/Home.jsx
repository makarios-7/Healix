import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaBell, FaSearch, FaCalendarAlt, FaTimes, FaFileMedical, FaClock, 
  FaPlus, FaUserCircle, FaHeartbeat, FaStethoscope, FaHome, FaRobot, 
  FaHistory, FaPlusSquare, FaMicroscope, FaSyringe 
} from "react-icons/fa";

import { useAppointments } from "../context/AppointmentContext"; 
import { authService } from "../services/api";
import fullLogo from "../assets/full logo update.jpg";

export default function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ username: "Meky", email: "" });
  const [loadingProfile, setLoadingProfile] = useState(true);
  const { appointments, cancelAppointment, refreshAppointments } = useAppointments();
  const [searchQuery, setSearchQuery] = useState("");

  const [recentAnalyses, setRecentAnalyses] = useState(() => {
    const saved = localStorage.getItem("recentAnalyses");
    return saved ? JSON.parse(saved) : [
      { id: "analysis-1", type: "Heart Disease", status: "unhealthy", date: "14/5" },
      { id: "analysis-2", type: "Diabetes", status: "unhealthy", date: "14/5" },
      { id: "analysis-3", type: "Kidney Disease", status: "unhealthy", date: "14/5" }
    ];
  });

  const filteredAnalyses = useMemo(() => {
    return [...recentAnalyses]
      .filter((analysis) => 
        ["heart disease", "diabetes", "kidney disease"].includes(analysis.type?.toLowerCase())
      )
      .sort((a, b) => b.id.localeCompare(a.id)); 
  }, [recentAnalyses]);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const profile = await authService.getProfile();
        setUser({ username: profile.userName || "Meky", email: profile.email });
        if (refreshAppointments) await refreshAppointments();
      } catch (err) {
        console.error("Sync Error:", err);
      } finally {
        setLoadingProfile(false);
      }
    };
    fetchInitialData();

    const handleStorageChange = () => {
      const saved = localStorage.getItem("recentAnalyses");
      if (saved) setRecentAnalyses(JSON.parse(saved));
    };
    
    handleStorageChange();
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [refreshAppointments]);

  const displayedAppointments = useMemo(() => {
    if (appointments && appointments.length > 0) return appointments;
    return [{ id: "mock-1", doctorName: "Dr. Demo Doctor", specialty: "Cardiology Consultation", doctorImg: null, date: "14 May, 2026", time: "09:00 AM" }];
  }, [appointments]);

  if (loadingProfile) return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center font-black italic uppercase tracking-tighter">
      Healix Syncing...
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 transition-colors duration-500 font-sans">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-800/60">
        <div className="max-w-[1400px] mx-auto px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-12">
            <img src={fullLogo} alt="Healix" className="h-9 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => navigate('/home')} />
            <nav className="hidden lg:flex items-center bg-slate-100/50 dark:bg-slate-800/50 p-1.5 rounded-2xl border border-slate-200/50 dark:border-slate-700/50">
              <TopNavLink icon={<FaHome />} label="Home" active onClick={() => navigate('/home')} />
              <TopNavLink icon={<FaCalendarAlt />} label="Booking" onClick={() => navigate('/schedule')} />
              <TopNavLink icon={<FaRobot />} label="AI Health" onClick={() => navigate('/ai-chat')} />
              <TopNavLink icon={<FaHistory />} label="History" onClick={() => navigate('/history')} />
            </nav>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 size-3" />
              <input type="text" placeholder="Search appointments..." className="bg-slate-100 dark:bg-slate-800 rounded-xl py-2 pl-10 pr-4 text-xs outline-none focus:ring-2 ring-blue-500/20 border-transparent transition-all w-64" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            </div>
            <button className="p-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 rounded-xl hover:text-blue-600 transition-all relative group">
              <FaBell size={16} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-800" />
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800 cursor-pointer group" onClick={() => navigate('/settings')}>
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-black dark:text-white leading-none uppercase tracking-tighter">{user.username}</p>
                <p className="text-[8px] text-blue-500 font-bold uppercase mt-1">Verified User</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-200/50 dark:shadow-none transition-transform group-hover:scale-105">
                {user.username[0]?.toUpperCase()}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-12">
          <section className="bg-[#0B8ED9] rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl shadow-blue-200/40 dark:shadow-none">
            <div className="relative z-10 max-w-md">
              <h2 className="text-5xl font-black italic uppercase tracking-tighter mb-4 leading-[0.9]">Stay Healthy, <br/> {user.username}</h2>
              <p className="text-blue-100 text-sm font-bold opacity-80 uppercase tracking-widest mb-10">Your digital health twin is up to date.</p>
              <button onClick={() => navigate('/schedule')} className="bg-white text-[#0B8ED9] px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-slate-900 hover:text-white transition-all flex items-center gap-3 group">
                <FaPlus className="group-hover:rotate-90 transition-transform" /> New Appointment
              </button>
            </div>
            <FaStethoscope className="absolute right-[-40px] bottom-[-40px] text-white/10 text-[22rem] -rotate-12 pointer-events-none" />
          </section>

          <section className="space-y-6">
            <div className="flex justify-between items-end px-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-none">Upcoming Appointment</h3>
              <button onClick={() => navigate('/schedule')} className="text-blue-500 text-xs font-semibold hover:underline">View All</button>
            </div>
            {/* التعديل الذكي هنا: تم حذف .slice(0, 1) لعمل رندر لكل الكروت داخل الـ مصفوفة، وتم إضافة space-y-4 لتنسيق المسافات بين المواعيد المتعددة */}
            <div className="w-full space-y-4">
              {displayedAppointments.length > 0 ? (
                displayedAppointments.map(app => (
                  <FullWidthAppointmentCard key={app.id} app={app} onCancel={cancelAppointment} />
                ))
              ) : (
                <div className="w-full py-12 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[2.5rem] flex flex-col items-center justify-center text-slate-300">
                  <FaCalendarAlt size={24} className="mb-3 opacity-20" />
                  <p className="text-[10px] font-black uppercase tracking-widest">No appointments scheduled</p>
                </div>
              )}
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex justify-between items-center px-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-none">Recent Analysis</h3>
              <button onClick={() => navigate('/history')} className="text-blue-500 text-xs font-semibold hover:underline">Full History</button>
            </div>
            <div className="space-y-4">
              {filteredAnalyses.length > 0 ? (
                filteredAnalyses.map((analysis) => (
                  <RecentAnalysisCard 
                    key={analysis.id}
                    type={analysis.type}
                    status={analysis.status}
                    date={analysis.date}
                  />
                ))
              ) : (
                <div className="bg-white dark:bg-slate-900/50 rounded-[2rem] border border-slate-100 dark:border-slate-800/60 p-12 flex flex-col items-center justify-center text-center">
                  <p className="text-sm font-medium text-slate-400">No recent analysis</p>
                </div>
              )}
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex justify-between items-center px-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-none">Medical Reports</h3>
              <button className="text-blue-500 text-xs font-semibold hover:underline">View All</button>
            </div>
            <div className="bg-white dark:bg-slate-900/50 rounded-[2rem] border border-slate-100 dark:border-slate-800/60 p-16 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-300">
                <FaFileMedical size={28} className="opacity-40" />
              </div>
              <p className="text-sm font-medium text-slate-400">No medical reports yet</p>
            </div>
          </section>
        </div>

        <div className="lg:col-span-4">
          <section className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group h-full min-h-[600px] flex flex-col">
            <div className="flex justify-between items-start mb-12 relative z-10">
              <div>
                <h4 className="text-sm font-black uppercase tracking-[0.3em] mb-2 text-blue-500">Healix Pulse</h4>
                <p className="text-[10px] opacity-60 font-bold uppercase tracking-widest">Biometric Synchronization</p>
              </div>
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center">
                <FaHeartbeat className="text-2xl animate-pulse text-red-500" />
              </div>
            </div>
            
            <div className="flex-grow flex items-end gap-2 mb-12 relative z-10 px-2">
              {[40, 70, 45, 90, 65, 80, 50, 85, 60, 95].map((h, i) => (
                <div key={i} style={{ height: `${h}%` }} className="flex-grow bg-gradient-to-t from-blue-600 to-indigo-400 rounded-full opacity-40 group-hover:opacity-100 transition-all duration-1000" />
              ))}
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-[2rem] p-6 border border-white/10 relative z-10 space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-4xl font-black italic tracking-tighter">72 <small className="text-xs font-normal opacity-50 not-italic uppercase tracking-widest">Bpm</small></span>
                <span className="bg-green-500/20 text-green-500 text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-tighter border border-green-500/30">Stable</span>
              </div>
              <div className="pt-6 border-t border-white/5 flex justify-between text-[10px] font-black uppercase tracking-widest opacity-40">
                <span>Last Sync</span>
                <span>Just Now</span>
              </div>
            </div>
            <FaHeartbeat className="absolute left-[-100px] top-1/2 -translate-y-1/2 text-white/[0.02] text-[30rem] pointer-events-none" />
          </section>
        </div>
      </main>
    </div>
  );
}

function TopNavLink({ icon, label, active, onClick }) {
  return (
    <button 
      onClick={onClick} 
      className={`px-8 py-2.5 rounded-xl flex items-center gap-3 transition-all ${active ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm font-black' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white font-bold'}`}
    >
      <span className="text-sm">{icon}</span>
      <span className="text-[10px] uppercase tracking-widest">{label}</span>
    </button>
  );
}

function FullWidthAppointmentCard({ app, onCancel }) {
  const displayDate = app.date || "May 14, 2026";
  const displayTime = app.time || "09:00 AM";

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition-shadow relative group">
      {app.id !== "mock-1" && (
        <button 
          onClick={() => onCancel && onCancel(app.id)}
          className="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-colors z-10"
          title="Cancel Appointment"
        >
          <FaTimes size={14} />
        </button>
      )}

      <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-blue-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center overflow-hidden">
            {app.doctorImg ? (
              <img src={app.doctorImg} className="w-full h-full object-cover" alt="" />
            ) : (
              <div className="w-full h-full bg-[#10b981]/10 flex items-center justify-center text-[#10b981]">
                <FaUserCircle size={32} />
              </div>
            )}
          </div>
          <div>
            <h4 className="font-bold text-base text-slate-800 dark:text-white mb-0.5">
              {app.doctorName || `Doctor #${app.doctorId}`}
            </h4>
            <p className="text-xs text-slate-400 font-medium">
              {app.spec || app.specialty || "General Medicine"}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
          <FaCalendarAlt className="text-blue-500 text-sm" /> {displayDate}
        </span>
        <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
          <FaClock className="text-blue-500 text-sm" /> {displayTime}
        </span>
      </div>

      <div className="mt-2">
        <button 
          onClick={() => alert(`Checking in for ${app.doctorName || 'your appointment'}...`)}
          className="w-full bg-[#046A75] hover:bg-[#03535C] text-white font-bold py-3.5 px-4 rounded-xl text-sm transition-colors uppercase tracking-wider flex items-center justify-center gap-2"
        >
          Check In
        </button>
      </div>
    </div>
  );
}

function RecentAnalysisCard({ type, status, date }) {
  const getStatusConfig = (status) => {
    switch (status?.toLowerCase()) {
      case "healthy":
        return {
          color: "text-green-500 dark:text-green-400",
          bg: "bg-green-500",
          border: "border-green-100 dark:border-green-950/20",
          label: "Healthy",
          desc: "All health indicators are within optimal range.",
          showDesc: false
        };
      case "risk":
      case "at risk":
        return {
          color: "text-amber-500 dark:text-amber-400",
          bg: "bg-amber-500",
          border: "border-amber-100 dark:border-amber-950/20",
          label: "At Risk",
          desc: "Some borderline risk factors detected. Consider preventive care adjustments.",
          showDesc: true
        };
      case "unhealthy":
      default:
        return {
          color: "text-red-500 dark:text-red-400",
          bg: "bg-red-500",
          border: "border-red-100 dark:border-red-950/20",
          label: "UNHEALTHY",
          desc: "Strong disease indicators detected. Please see a doctor immediately.",
          showDesc: true
        };
    }
  };

  const config = getStatusConfig(status);
  
  const renderAnalysisIcon = () => {
    const lowerType = type?.toLowerCase();
    if (lowerType === "heart disease") return <FaHeartbeat className={config.color} size={18} />;
    if (lowerType === "kidney disease") return <FaMicroscope className={config.color} size={18} />;
    if (lowerType === "diabetes") return <FaSyringe className={config.color} size={18} />;
    return <FaStethoscope className={config.color} size={18} />;
  };

  return (
    <div className={`bg-white dark:bg-slate-900 p-6 rounded-[2rem] border ${config.border} shadow-sm hover:shadow-md transition-all relative overflow-hidden`}>
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-3">
          {renderAnalysisIcon()}
          <h4 className="text-sm font-black text-slate-800 dark:text-slate-200 uppercase tracking-wide">
            AI {type} Analysis
          </h4>
        </div>
        <span className="text-xs font-bold text-slate-400">{date}</span>
      </div>

      <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
        Status: <span className={`font-black tracking-normal ${config.color}`}>{config.label}</span>
      </div>

      {config.showDesc && (
        <p className="text-[11px] text-slate-400 dark:text-slate-500 font-bold italic leading-relaxed mt-1">
          {config.desc}
        </p>
      )}

      <div className={`h-1 w-full ${config.bg} rounded-full absolute bottom-0 left-0`} />
    </div>
  );
}