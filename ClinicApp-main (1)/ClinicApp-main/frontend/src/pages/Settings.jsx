import { 
  FaBell, FaSearch, FaCalendarAlt, FaTimes, FaFileMedical, FaClock, 
  FaPlus, FaUserCircle, FaHeartbeat, FaStethoscope, FaHome, FaRobot, 
  FaHistory, FaCog, FaMoon, FaSun, FaAt, FaLock, FaUserShield, FaFingerprint, 
  FaShareAlt, FaQuestionCircle, FaEnvelope, FaSignOutAlt, FaChevronRight, FaArrowRight,
  FaFileAlt
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { authService } from "../services/api";
import fullLogo from "../assets/full logo update.jpg"; // المسار الآمن الخالي من المسافات

export default function Settings() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ username: "Meky", email: "" });
  const [userData, setUserData] = useState({ username: "Loading...", email: "...", role: "Patient" });
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchRealData = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;

      try {
        const profile = await authService.getProfile();
        const info = {
          username: profile.userName || profile.email?.split('@')[0] || "Meky",
          email: profile.email || "user@healix.com",
          role: profile.roles?.[0] || "Patient"
        };
        setUserData(info);
        setUser({ username: info.username, email: info.email });
      } catch (err) {
        console.error("Settings: Failed to fetch profile", err);
        setUserData({ username: "Meky", email: "meky@healix.com", role: "Patient" });
      }
    };
    fetchRealData();
  }, []);

  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  const [biometric, setBiometric] = useState(() => localStorage.getItem("setting_biometric") === "true");
  const [appAlerts, setAppAlerts] = useState(() => localStorage.getItem("setting_alerts") === "true");
  const [emailReports, setEmailReports] = useState(() => localStorage.getItem("setting_reports") === "true");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(""); 
  const [newValue, setNewValue] = useState("");
  const [loading, setLoading] = useState(false);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    document.documentElement.classList.toggle("dark", newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  const handleToggle = (key, setter, value) => {
    const newVal = !value;
    setter(newVal);
    localStorage.setItem(key, newVal ? "true" : "false");
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleSettingClick = (type, currentVal = "") => {
    if (type === "Contact Us") return navigate("/contact");
    if (type === "Help Center") return alert("Redirecting to Healix Knowledge Base...");
    if (type === "Data Sharing") return alert("Data propagation protocols updated via network system.");
    
    setModalType(type);
    setNewValue(type === "Password" ? "" : currentVal);
    setIsModalOpen(true);
  };

  const handleUpdate = async () => {
    if (!newValue.trim()) return alert("Field cannot be empty!");
    setLoading(true);
    try {
      const updateData = {};
      if (modalType === "Email Address") updateData.email = newValue;
      if (modalType === "Password") updateData.password = newValue;
      
      await authService.updateProfile(updateData);
      if (modalType === "Email Address") {
        setUserData(prev => ({ ...prev, email: newValue }));
        setUser(prev => ({ ...prev, email: newValue }));
      }
      
      setIsModalOpen(false);
      alert(`${modalType} updated successfully.`);
    } catch (err) {
      alert("Update Failed: " + (err.response?.data?.message || "Server Synchronization Error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 transition-colors duration-500 font-sans pb-16">
      
      {/* Navbar الموحد العلوي المودرن */}
      <header className="sticky top-0 z-50 bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-800/60">
        <div className="max-w-[1400px] mx-auto px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-12">
            <img src={fullLogo} alt="Healix" className="h-9 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => navigate('/home')} />
            <nav className="hidden lg:flex items-center bg-slate-100/50 dark:bg-slate-800/50 p-1.5 rounded-2xl border border-slate-200/50 dark:border-slate-700/50">
              <TopNavLink icon={<FaHome />} label="Home" onClick={() => navigate('/home')} />
              <TopNavLink icon={<FaCalendarAlt />} label="Booking" onClick={() => navigate('/schedule')} />
              <TopNavLink icon={<FaRobot />} label="AI Health" onClick={() => navigate('/ai-chat')} />
              <TopNavLink icon={<FaHistory />} label="History" onClick={() => navigate('/history')} />
            </nav>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 size-3" />
              <input type="text" placeholder="Search parameters..." className="bg-slate-100 dark:bg-slate-800 rounded-xl py-2 pl-10 pr-4 text-xs outline-none focus:ring-2 ring-blue-500/20 border-transparent transition-all w-64" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            </div>
            <button className="p-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 rounded-xl hover:text-blue-600 transition-all relative group">
              <FaBell size={16} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-800" />
            </button>
            
            {/* تم تفعيل نمط الزر النشط هنا عند التواجد بصفحة الإعدادات */}
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800 cursor-pointer group" onClick={() => navigate('/settings')}>
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-black dark:text-white leading-none uppercase tracking-tighter">{user.username}</p>
                <p className="text-[8px] text-blue-500 font-bold uppercase mt-1">Settings Profile</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-200/50 dark:shadow-none transition-transform ring-2 ring-blue-500/50 scale-105">
                {user.username[0]?.toUpperCase()}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* مودال التحديث الناعم والآمن */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-900/40 backdrop-blur-md p-4 transition-opacity duration-300">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[2rem] border border-slate-100 dark:border-slate-800 p-8 shadow-2xl scale-100 transition-transform duration-300">
             <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Update <span className="text-[#0B8ED9]">{modalType.split(' ')[0]}</span></h2>
                <button onClick={() => setIsModalOpen(false)} className="w-9 h-9 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors"><FaTimes/></button>
             </div>
             
             <div className="space-y-5">
                <div>
                   <label className="block mb-2 text-xs font-semibold text-slate-400 ml-1">New Value</label>
                   <input 
                     type={modalType === "Password" ? "password" : "text"}
                     className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3.5 rounded-xl font-medium outline-none focus:ring-2 ring-blue-500/20 text-slate-900 dark:text-white transition-all text-sm"
                     placeholder={`Enter new ${modalType}...`}
                     value={newValue}
                     onChange={(e) => setNewValue(e.target.value)}
                   />
                </div>
                <button 
                  onClick={handleUpdate}
                  disabled={loading}
                  className="w-full py-3.5 bg-[#0B8ED9] hover:bg-[#0979ba] text-white rounded-xl font-bold text-sm tracking-wide transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-md shadow-blue-500/10"
                >
                  {loading ? "Updating..." : "Confirm Update"} <FaArrowRight size={12} />
                </button>
             </div>
          </div>
        </div>
      )}

      {/* المحتوى الرئيسي */}
      <main className="max-w-2xl mx-auto px-6 pt-12 space-y-10">
        
        {/* بطاقة المستخدم الشخصية العلوية */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800/80 shadow-sm flex items-center gap-5">
          <div className="w-14 h-14 bg-blue-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-[#0B8ED9] shadow-sm flex-shrink-0">
            <FaUserShield size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white leading-tight">{userData.username}</h2>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-0.5">{userData.role} Account</p>
          </div>
        </div>

        {/* كتل مجموعات الإعدادات */}
        <div className="space-y-8">
          <SettingsGroup title="Interface Customization">
            <ToggleRow 
              icon={isDark ? <FaMoon /> : <FaSun />} 
              label="Visual Theme" 
              isEnabled={isDark} 
              onToggle={toggleTheme} 
              color="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300" 
            />
          </SettingsGroup>

          <SettingsGroup title="Account Security">
            <SettingRow icon={<FaAt />} label="Email Node" value={userData.email} color="bg-blue-50 dark:bg-blue-950/40 text-blue-500" onClick={() => handleSettingClick("Email Address", userData.email)} />
            <SettingRow icon={<FaLock />} label="Auth Password" color="bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500" onClick={() => handleSettingClick("Password")} />
            <SettingRow icon={<FaUserShield />} label="Access Role" value={userData.role} color="bg-cyan-50 dark:bg-cyan-950/40 text-cyan-500" isLast />
          </SettingsGroup>

          <SettingsGroup title="Privacy Protocols">
            <ToggleRow 
              icon={<FaFingerprint />} 
              label="Biometric ID" 
              isEnabled={biometric} 
              onToggle={() => handleToggle("setting_biometric", setBiometric, biometric)} 
              color="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500" 
            />
            <SettingRow icon={<FaShareAlt />} label="Data Propagation" color="bg-teal-50 dark:bg-teal-950/40 text-teal-500" isLast onClick={() => handleSettingClick("Data Sharing")} />
          </SettingsGroup>

          <SettingsGroup title="Alert Preferences">
            <ToggleRow 
              icon={<FaBell />} 
              label="Live Alerts" 
              isEnabled={appAlerts} 
              onToggle={() => handleToggle("setting_alerts", setAppAlerts, appAlerts)} 
              color="bg-orange-50 dark:bg-orange-950/40 text-orange-500" 
            />
            <ToggleRow 
              icon={<FaFileAlt />} 
              label="Email Logs" 
              isEnabled={emailReports} 
              onToggle={() => handleToggle("setting_reports", setEmailReports, emailReports)} 
              color="bg-rose-50 dark:bg-rose-950/40 text-rose-500" 
              isLast 
            />
          </SettingsGroup>

          <SettingsGroup title="Terminal Support">
            <SettingRow icon={<FaQuestionCircle />} label="Help Index" color="bg-slate-100 dark:bg-slate-800 text-slate-500" onClick={() => handleSettingClick("Help Center")} />
            <SettingRow icon={<FaEnvelope />} label="Signal Support" color="bg-blue-50 dark:bg-blue-950/40 text-blue-400" isLast onClick={() => handleSettingClick("Contact Us")} />
          </SettingsGroup>

          {/* زر إنهاء الجلسة التدميري الخفيف */}
          <div className="pt-2">
             <button 
               onClick={handleLogout}
               className="w-full py-4 bg-red-50 dark:bg-red-950/20 text-red-500 hover:bg-red-500 hover:text-white font-bold rounded-2xl transition-all shadow-sm flex items-center justify-center gap-2 border border-red-100 dark:border-red-950"
             >
               <FaSignOutAlt className="rotate-180" size={14}/> Terminate Session
             </button>
          </div>
        </div>
      </main>
    </div>
  );
}

// --- المكونات الفرعية المشتركة والآمنة ---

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

function SettingsGroup({ title, children }) {
  return (
    <div className="space-y-3">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-2">{title}</h3>
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-[2rem] overflow-hidden shadow-sm">
        {children}
      </div>
    </div>
  );
}

function SettingRow({ icon, label, value, color, isLast, onClick }) {
  return (
    <div 
      onClick={onClick}
      className={`flex items-center justify-between p-5 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors cursor-pointer group ${!isLast ? 'border-b border-slate-100 dark:border-slate-800/60' : ''}`}
    >
      <div className="flex items-center gap-4 min-w-0">
        <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center flex-shrink-0 font-bold`}>
          {icon}
        </div>
        <span className="font-semibold text-sm text-slate-800 dark:text-slate-200 truncate">{label}</span>
      </div>
      <div className="flex items-center gap-3 flex-shrink-0 max-w-[60%]">
        {value && <span className="text-xs font-medium text-slate-400 bg-slate-50 dark:bg-slate-800 px-3 py-1 rounded-lg truncate">{value}</span>}
        <FaChevronRight className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all" size={10} />
      </div>
    </div>
  );
}

function ToggleRow({ icon, label, isEnabled, onToggle, color, isLast }) {
  return (
    <div className={`flex items-center justify-between p-5 ${!isLast ? 'border-b border-slate-100 dark:border-slate-800/60' : ''}`}>
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center flex-shrink-0`}>
          {icon}
        </div>
        <span className="font-semibold text-sm text-slate-800 dark:text-slate-200">{label}</span>
      </div>
      
      <button 
        onClick={onToggle} 
        className={`w-12 h-6 rounded-full p-0.5 transition-all duration-300 flex-shrink-0 relative ${isEnabled ? 'bg-green-500' : 'bg-slate-200 dark:bg-slate-700'}`}
      >
        <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300 transform ${isEnabled ? 'translate-x-6' : 'translate-x-0'}`}></div>
      </button>
    </div>
  );
}