import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaSearch, FaCalendarAlt, FaTimes, FaHistory, FaHome, FaRobot, 
  FaTrashAlt, FaClock, FaUserCircle, FaHeartbeat, FaMicroscope, FaCog, FaNotesMedical
} from "react-icons/fa";
import { useAppointments } from "../context/AppointmentContext";
import fullLogo from "../assets/full logo update.jpg";

export default function History() {
  const navigate = useNavigate();
  const { appointments, cancelAppointment } = useAppointments();
  
  const [analysesHistory, setAnalysesHistory] = useState(() => {
    const saved = localStorage.getItem("recentAnalyses");
    return saved ? JSON.parse(saved) : [];
  });

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem("recentAnalyses");
      setAnalysesHistory(saved ? JSON.parse(saved) : []);
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const filteredHistory = useMemo(() => {
    // الأنواع المسموح بها فقط
    const allowedTypes = ["heart", "kidney", "diabetes"];
    
    return analysesHistory.filter((item) => {
      const typeLower = item.type?.toLowerCase() || "";
      const matchesSearch = typeLower.includes(searchQuery.toLowerCase());
      const isAllowed = allowedTypes.some(type => typeLower.includes(type));
      return matchesSearch && isAllowed;
    });
  }, [analysesHistory, searchQuery]);

  const handleDeleteItem = (id) => {
    const updated = analysesHistory.filter(item => item.id !== id);
    setAnalysesHistory(updated);
    localStorage.setItem("recentAnalyses", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 transition-colors duration-500 font-sans">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-800/60">
        <div className="max-w-[1400px] mx-auto px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-12">
            <img src={fullLogo} alt="Healix" className="h-9 cursor-pointer" onClick={() => navigate('/home')} />
            <nav className="hidden lg:flex items-center bg-slate-100/50 dark:bg-slate-800/50 p-1.5 rounded-2xl border border-slate-200/50">
              <TopNavLink icon={<FaHome />} label="Home" onClick={() => navigate('/home')} />
              <TopNavLink icon={<FaCalendarAlt />} label="Booking" onClick={() => navigate('/schedule')} />
              <TopNavLink icon={<FaRobot />} label="AI Health" onClick={() => navigate('/ai-chat')} />
              <TopNavLink icon={<FaHistory />} label="History" active />
            </nav>
          </div>
          <button className="p-2.5 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 text-slate-500" onClick={() => navigate('/settings')}>
            <FaCog size={16} />
          </button>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto p-8 space-y-12">
        <h1 className="text-4xl font-black italic uppercase tracking-tighter">Medical History</h1>

        <section className="space-y-6">
          <h3 className="text-xl font-bold px-4">Upcoming Appointments</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {appointments.length > 0 ? appointments.map(app => (
              <FullWidthAppointmentCard key={app.id} app={app} onCancel={cancelAppointment} />
            )) : <p className="px-4 text-slate-400 italic">No upcoming appointments.</p>}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between px-4">
            <h3 className="text-xl font-bold">Recent Analysis</h3>
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                placeholder="Search analysis..." 
                className="bg-white dark:bg-slate-900 rounded-xl py-2 pl-10 pr-4 text-xs border outline-none focus:ring-2 ring-blue-500/20"
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHistory.length > 0 ? (
              filteredHistory.map((item) => (
                <HistoryAnalysisCard key={item.id} item={item} onDelete={handleDeleteItem} />
              ))
            ) : (
              <p className="px-4 text-slate-400">No records found.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function TopNavLink({ icon, label, active, onClick }) {
  return (
    <button onClick={onClick} className={`px-8 py-2.5 rounded-xl flex items-center gap-3 transition-all ${active ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm font-black' : 'text-slate-500 font-bold'}`}>
      <span className="text-sm">{icon}</span>
      <span className="text-[10px] uppercase tracking-widest">{label}</span>
    </button>
  );
}

function FullWidthAppointmentCard({ app, onCancel }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-[2rem] border p-6 shadow-sm flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500">
            <FaUserCircle size={28} />
          </div>
          <div>
            <h4 className="font-bold text-sm">{app.doctorName}</h4>
            <p className="text-xs text-slate-400">{app.specialty}</p>
          </div>
        </div>
        <button onClick={() => onCancel(app.id)} className="text-slate-400 hover:text-red-500"><FaTimes /></button>
      </div>
      <div className="flex gap-6 text-xs text-slate-500 font-bold">
        <span><FaCalendarAlt className="inline mr-2 text-blue-500"/>{app.date}</span>
        <span><FaClock className="inline mr-2 text-blue-500"/>{app.time}</span>
      </div>
    </div>
  );
}

function HistoryAnalysisCard({ item, onDelete }) {
  // تحديد الأيقونة حسب النوع
  const getIcon = (type) => {
    const t = type.toLowerCase();
    if (t.includes("heart")) return <FaHeartbeat className="text-red-500" size={20}/>;
    if (t.includes("kidney")) return <FaMicroscope className="text-blue-500" size={20}/>;
    if (t.includes("diabetes")) return <FaNotesMedical className="text-emerald-500" size={20}/>;
    return <FaStethoscope className="text-slate-500" size={20}/>;
  };

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border shadow-sm flex flex-col gap-4">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          {getIcon(item.type)}
          <h4 className="font-bold text-sm uppercase">{item.type}</h4>
        </div>
        <button onClick={() => onDelete(item.id)} className="text-red-400 hover:text-red-600"><FaTrashAlt size={12}/></button>
      </div>
      <p className="text-[10px] font-black uppercase text-slate-400">Date: {item.date}</p>
      <div className={`px-3 py-1 rounded-full text-[10px] font-bold w-fit ${item.status === 'healthy' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
        {item.status?.toUpperCase()}
      </div>
    </div>
  );
}