import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaHome, FaBrain, FaRegClock, FaUserCircle, FaBell, 
  FaEllipsisV, FaChevronLeft, FaShareAlt, FaPlus, FaCheckCircle, 
  FaTrash, FaVideo, FaThLarge
} from "react-icons/fa";

export default function DoctorHome() {
  const navigate = useNavigate();

  // التحكم في الشاشة الحالية: 'dashboard' لعرض المواعيد، أو 'patient-view' لفحص المريض
  const [currentScreen, setCurrentScreen] = useState("dashboard");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [doctorReport, setDoctorReport] = useState("");
  const [toastMessage, setToastMessage] = useState("");

  // حالات كارت إضافة الملاحظة الجديد (Modal)
  const [showObservationModal, setShowObservationModal] = useState(false);
  const [newObservationText, setNewObservationText] = useState("");

  // بيانات المواعيد الحالية (Dynamic State)
  const [appointments, setAppointments] = useState([
    { id: 1, time: "9:00 AM", name: "demo_patient", type: "General Consultation", age: 42, blood: "O+", idCode: "#DE-12345", risk: 94, status: "Unhealthy" },
    { id: 2, time: "2:05 AM", name: "Unknown Patient", type: "Consultation", age: 30, blood: "A+", idCode: "#DE-98765", risk: 12, status: "Normal" },
    { id: 3, time: "2:05 AM", name: "Unknown Patient", type: "Consultation", age: 55, blood: "B-", idCode: "#DE-44556", risk: 45, status: "Warning" }
  ]);

  // السجلات الطبية السابقة للمريض الحالي
  const [observations, setObservations] = useState([
    { id: 1, type: "Latest Visit", date: "Oct 12, 2023", text: "Stable vitals, continued medication." },
    { id: 2, type: "Past Visit", date: "Oct 11, 2023", text: "Lipid panel and metabolic results." }
  ]);

  // نتائج التحاليل المخبرية للمريض
  const [labResults, setLabResults] = useState([
    { id: 1, name: "Glucose", status: "Normal", value: "98 mg/dL", color: "text-green-600" }
  ]);

  // إظهار إشعار Toast مؤقت عند إرسال التقرير
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 4000);
  };

  // معالجة بدء الفحص
  const handleStartConsultation = (patient) => {
    setSelectedPatient(patient);
    setCurrentScreen("patient-view");
    setDoctorReport("");
  };

  // حذف موعد من القائمة
  const handleDeleteAppointment = (id) => {
    setAppointments(appointments.filter(app => app.id !== id));
    setActiveMenuId(null);
  };

  // إرسال التقرير للمريض مباشرة
  const handleSendReport = () => {
    if (!doctorReport.trim()) return alert("Please enter professional observations first.");
    
    if (labResults.length === 1) {
      setLabResults([...labResults, { id: 2, name: "Cholesterol", status: "Normal", value: "185 mg/dL", color: "text-green-600" }]);
    }

    showToast("Report sent to patient successfully!");
  };

  // معالجة زر الـ Add الفعلي الموجود داخل كارت الملاحظة المنبثق
  const handleConfirmAddObservation = () => {
    if (!newObservationText.trim()) return alert("Please enter observation details first.");

    const newOb = {
      id: Date.now(),
      type: "Latest Visit",
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      text: newObservationText
    };

    setObservations([
      newOb, 
      ...observations.map(o => o.type === "Latest Visit" ? { ...o, type: "Past Visit" } : o)
    ]);

    showToast("Observation added to history successfully!");
    setNewObservationText(""); 
    setShowObservationModal(false);
  };

  return (
    <div className="min-h-screen bg-[#F4F8FA] text-slate-800 font-sans pb-12 relative">
      
      {/* البار العلوي الموحد للنظام مع الـ Navigation Bar المدمج */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-100 px-6 py-2.5 flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm">
        
        {/* الجزء الأيسر: الشعار وزر الرجوع */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-3">
            {currentScreen === "patient-view" && (
              <button onClick={() => setCurrentScreen("dashboard")} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
                <FaChevronLeft size={16} />
              </button>
            )}
            <span className="text-[#0B8ED9] font-black text-xl tracking-tight flex items-center gap-2 cursor-pointer" onClick={() => setCurrentScreen("dashboard")}>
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

        {/* الجزء الأوسط: الـ Navigation Bar المربوط بالمسارات الفعلية */}
        <nav className="flex items-center justify-center bg-slate-50 p-1 rounded-xl border border-slate-100/80 w-full md:w-auto max-w-md md:max-w-none overflow-x-auto whitespace-nowrap">
          
          <button 
            onClick={() => setCurrentScreen("dashboard")}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide transition-all ${currentScreen === "dashboard" ? "bg-white text-[#0B8ED9] shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
          >
            <FaHome size={14} />
            <span>Home</span>
          </button>

          {/* التوجيه الفعلي لصفحة الـ Schedule بالتصميم الجديد */}
          <button 
            onClick={() => navigate("/doctor-schedule")}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide text-slate-400 hover:text-slate-600 transition-all"
          >
            <FaRegClock size={14} />
            <span>Schedule</span>
          </button>

          {/* توجيه مباشر لصفحة الـ Drive AI المستقلة لتطابق التصميم الجديد */}
          <button 
            onClick={() => navigate("/drive-ai")}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide text-slate-400 hover:text-slate-600 transition-all"
          >
            <FaBrain size={14} />
            <span>Drive AI</span>
          </button>

          {/* Records التوجيه الفعلي لصفحة الـ */}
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

      {/* شاشة لوحة التحكم الرئيسية (Dashboard) */}
      {currentScreen === "dashboard" && (
        <main className="max-w-[1200px] mx-auto px-6 pt-8 space-y-6">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-[#0B8ED9] uppercase">Today</span>
            <h1 className="text-2xl font-black text-slate-900 mt-1">Welcome back, Dr. Julian Sterling</h1>
          </div>

          {/* بانر المساعد العيادي يوجه لصفحة الـ Drive AI عند الضغط عليه */}
          <div 
            onClick={() => navigate("/drive-ai")}
            className="bg-emerald-50/60 border border-emerald-100/70 p-5 rounded-2xl flex items-center gap-4 cursor-pointer hover:bg-emerald-50 transition-colors"
          >
            <div className="w-10 h-10 bg-[#0B8ED9]/10 text-[#0B8ED9] rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
              <FaBrain size={18} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#0B8ED9]">Clinical Assistant Active</h4>
              <p className="text-xs font-medium text-slate-500 mt-0.5">3 critical lab results require your urgent review.</p>
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-50 flex justify-between items-center">
              <div className="flex items-center gap-2 text-slate-700 font-bold text-sm">
                <FaRegClock className="text-[#0B8ED9]" size={14} /> Today's Schedule
              </div>
              {/* تعديل مسار زر View All أيضاً ليوجه لصفحة الجدول */}
              <button onClick={() => navigate("/doctor-schedule")} className="text-xs font-bold text-[#0B8ED9] hover:underline">View All</button>
            </div>

            <div className="divide-y divide-slate-50">
              {appointments.map((app) => (
                <div key={app.id} className="p-5 flex items-center justify-between hover:bg-slate-50/40 transition-colors relative">
                  <div className="flex items-start gap-8 min-w-0">
                    <div className="text-center flex-shrink-0">
                      <p className="text-sm font-black text-slate-900 leading-none">{app.time.split(' ')[0]}</p>
                      <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase">{app.time.split(' ')[1]}</p>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-800 truncate">{app.name}</p>
                      <p className="text-xs text-slate-400 font-medium mt-0.5">{app.type}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 relative">
                    <button 
                      onClick={() => handleStartConsultation(app)}
                      className="px-4 py-1.5 bg-[#017E84] hover:bg-[#01666b] text-white font-bold text-xs rounded-lg shadow-sm transition-all tracking-wider uppercase"
                    >
                      Start
                    </button>
                    
                    <button 
                      onClick={() => setActiveMenuId(activeMenuId === app.id ? null : app.id)}
                      className="p-2 text-slate-400 hover:text-slate-600 rounded-lg transition-colors"
                    >
                      <FaEllipsisV size={12} />
                    </button>

                    {activeMenuId === app.id && (
                      <div className="absolute right-0 top-10 w-40 bg-white border border-slate-100 rounded-xl shadow-xl z-50 py-1.5 text-xs font-semibold overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                        <button onClick={() => navigate("/doctor-schedule")} className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center gap-2 text-slate-600">
                          <FaRegClock className="text-slate-400" size={12} /> Reschedule
                        </button>
                        <button onClick={() => handleDeleteAppointment(app.id)} className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-500 flex items-center gap-2">
                          <FaTrash size={12} /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-orange-50/50 border border-orange-100 p-6 rounded-2xl text-center shadow-sm">
              <span className="text-3xl font-black text-orange-700">12</span>
              <p className="text-[10px] font-bold text-orange-500 uppercase tracking-widest mt-1">Labs Pending</p>
            </div>
            <div className="bg-cyan-50/50 border border-cyan-100 p-6 rounded-2xl text-center shadow-sm">
              <span className="text-3xl font-black text-cyan-700">24</span>
              <p className="text-[10px] font-bold text-cyan-500 uppercase tracking-widest mt-1">Daily Patients</p>
            </div>
          </div>
        </main>
      )}

      {/* شاشة فحص حالة المريض الكاملة (Patient View & AI Metrics) */}
      {currentScreen === "patient-view" && selectedPatient && (
        <main className="max-w-[1200px] mx-auto px-6 pt-8 space-y-6">
          
          {/* كارت المريض العلوي */}
          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center font-bold text-[#017E84] text-lg">
                {selectedPatient.name[0].toUpperCase()}
              </div>
              <div>
                <h2 className="text-lg font-black text-slate-800 leading-none">{selectedPatient.name}</h2>
                <div className="flex items-center gap-3 mt-2 text-xs font-bold text-slate-400">
                  <span>ID: <span className="text-slate-600">{selectedPatient.idCode}</span></span>
                  <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-500">Age: {selectedPatient.age}</span>
                  <span className="bg-red-50 px-2 py-0.5 rounded text-red-500">Blood: {selectedPatient.blood}</span>
                </div>
              </div>
            </div>
            <button className="p-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl text-slate-500 transition-all">
              <FaShareAlt size={14} />
            </button>
          </div>

          {/* لوحة نتائج عميل الذكاء الاصطناعي */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1 flex items-center gap-1.5">
              <FaBrain className="text-[#017E84]" /> AI Agent Results
            </div>

            <div 
              onClick={() => navigate("/drive-ai")}
              className="bg-gradient-to-r from-[#017E84] via-slate-700 to-rose-500 rounded-2xl p-5 text-white flex items-center justify-between cursor-pointer shadow-md shadow-slate-200 hover:opacity-95 transition-opacity"
            >
              <div>
                <span className="text-[10px] font-bold tracking-widest uppercase opacity-80">Heart Disease Stability</span>
                <h3 className="text-xl font-black tracking-wide mt-1 uppercase">{selectedPatient.status}</h3>
                <span className="text-[10px] opacity-70 block mt-2">Tap to view full analysis panel</span>
              </div>
              <div className="relative flex items-center justify-center">
                <div className="w-14 h-14 rounded-full border-4 border-white/20 flex items-center justify-center font-black text-lg">
                  {selectedPatient.risk}
                </div>
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full animate-ping" />
              </div>
            </div>
          </div>

          {/* كتابة التقرير الطبي */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">📝 Doctor Report</div>
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
              <textarea 
                rows={4}
                className="w-full bg-slate-50 border border-slate-100 rounded-xl p-4 text-sm font-medium outline-none focus:ring-2 ring-[#017E84]/20 transition-all resize-none text-slate-800 placeholder-slate-400"
                placeholder="Enter your professional report..."
                value={doctorReport}
                onChange={(e) => setDoctorReport(e.target.value)}
              />
              <button 
                onClick={handleSendReport}
                className="w-full py-3 bg-[#017E84] hover:bg-[#01666b] text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                Send To Patient
              </button>
            </div>
          </div>

          {/* لوحة الملاحظات الطبية */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">🔄 Clinical Observations</div>
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-6">
              {observations.map((obs) => (
                <div key={obs.id} className="flex gap-4 relative">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-3 h-3 bg-[#017E84] rounded-full mt-1 z-10" />
                    <div className="w-0.5 bg-slate-100 flex-grow my-1" />
                  </div>
                  <div className="pb-2">
                    <h5 className="text-xs font-black text-slate-800">{obs.type}</h5>
                    <span className="text-[10px] text-slate-400 font-bold block mt-0.5">{obs.date}</span>
                    <p className="text-xs font-medium text-slate-500 mt-1.5 bg-slate-50/50 px-3 py-2 rounded-lg border border-slate-100/50">{obs.text}</p>
                  </div>
                </div>
              ))}
              
              <div className="flex gap-3 pt-2">
                <button 
                  onClick={() => setShowObservationModal(true)}
                  className="flex-1 py-3 bg-[#017E84] text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-[#01666b] transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <FaPlus size={10} /> Add Observation
                </button>
                <button className="px-4 bg-slate-50 border border-slate-100 text-slate-500 rounded-xl hover:bg-slate-100 transition-colors flex items-center justify-center">
                  <FaVideo size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* نتائج تحاليل المختبر الحالية */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">🔬 Latest Lab Results</div>
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm divide-y divide-slate-50">
              {labResults.map((lab) => (
                <div key={lab.id} className="py-3 first:pt-0 last:pb-0 flex justify-between items-center text-xs">
                  <div>
                    <p className="font-bold text-slate-800">{lab.name}</p>
                    <span className={`text-[10px] font-black uppercase ${lab.color}`}>{lab.status}</span>
                  </div>
                  <span className="font-black text-slate-900 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100/60">{lab.value}</span>
                </div>
              ))}
            </div>
          </div>

        </main>
      )}

      {/* الـ Modal Card المنبثق */}
      {showObservationModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-[110] p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl border border-slate-100 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <span className="w-1.5 h-4 bg-[#017E84] rounded-full"></span> New Observation
              </h3>
              <button 
                onClick={() => { setShowObservationModal(false); setNewObservationText(""); }} 
                className="text-xs font-bold text-slate-400 hover:text-slate-600 bg-slate-50 px-2 py-1 rounded-lg"
              >
                Cancel
              </button>
            </div>
            
            <textarea
              rows={3}
              value={newObservationText}
              onChange={(e) => setNewObservationText(e.target.value)}
              placeholder="Type your clinical note or assessment here..."
              className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-xs font-medium outline-none focus:ring-2 ring-[#017E84]/20 transition-all resize-none text-slate-800 placeholder-slate-400"
            />

            <button
              onClick={handleConfirmAddObservation}
              className="w-full py-2.5 bg-[#017E84] hover:bg-[#01666b] text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
            >
              <FaPlus size={9} /> Add
            </button>
          </div>
        </div>
      )}

      {/* الـ Toast Notification الموحد */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs font-bold px-6 py-3.5 rounded-xl shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-300 z-[100]">
          <FaCheckCircle className="text-emerald-400" /> {toastMessage}
        </div>
      )}
    </div>
  );
}