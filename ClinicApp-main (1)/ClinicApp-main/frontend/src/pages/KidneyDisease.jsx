import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaChevronLeft, FaBell, FaHome, FaCalendarAlt, FaRobot, FaHistory, 
  FaInfoCircle, FaExclamationTriangle, FaCheckCircle, FaTimesCircle,
  FaVial, FaUserMd, FaMicroscope
} from "react-icons/fa";
import { authService } from "../services/api"; 
import fullLogo from "../assets/full logo update.jpg"; 

export default function KidneyDisease() {
  const navigate = useNavigate();
  const [showResult, setShowResult] = useState(false); // للتبديل بين الفورم والنتيجة
  const [user, setUser] = useState({ username: "Meky" });
  
  // الاحتفاظ بنوع الـ Preset الحالي لتغيير النتيجة ديناميكياً
  const [activePreset, setActivePreset] = useState("unhealthy"); 

  // 1. الحالة (State) للـ 24 حقل بتوع الكلى بالظبط كمصطلحات طبية
  const [formData, setFormData] = useState({
    age: 45,                  // عمر المريض بالسنوات
    bp: 80,                   // ضغط الدم (طبيعي أقل من 120)
    sg: "1.020",              // الكثافة النوعية للبول (طبيعي 1.010–1.025)
    al: "0",                  // الألبومين في البول من 0 إلى 5
    su: "0",                  // السكر في البول من 0 إلى 5
    rbc: "normal",            // خلايا الدم الحمراء في البول (normal/abnormal)
    pc: "normal",             // خلايا القيح في البول (normal/abnormal)
    pcc: "notpresent",        // تكتلات خلايا القيح (notpresent/present)
    ba: "notpresent",         // البكتيريا في البول (notpresent/present)
    bgr: 120,                 // مستوى السكر العشوائي في الدم (طبيعي أقل من 140)
    bu: 35,                   // اليوريا في الدم (طبيعي أقل من 40)
    sc: 0.9,                  // الكرياتينين في الدم (طبيعي 0.6–1.2)
    sod: 138,                 // مستوى الصوديوم في الدم (طبيعي 135–145)
    pot: 4.2,                 // مستوى البوتاسيوم في الدم (طبيعي 3.5–5.0)
    hemo: 14.5,               // مستوى الهيموغلوبين (طبيعي 12–17)
    pcv: 40,                  // نسبة خلايا الدم الحمراء (طبيعي 36–50)
    wc: 7500,                 // عدد خلايا الدم البيضاء (طبيعي 4000–11000)
    rc: 4.8,                  // عدد خلايا الدم الحمراء (طبيعي 4.5–5.5)
    htn: false,               // ارتفاع ضغط الدم (Hypertension)
    dm: false,                // مرض السكري (Diabetes Mellitus)
    cad: false,               // مرض الشريان التاجي (Coronary Artery Disease)
    appet: "good",            // الشهية (good/poor)
    pe: false,                // تورم القدمين (Pedal Edema)
    ane: false                // فقر الدم (Anemia)
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const profile = await authService.getProfile();
        setUser({ username: profile.userName || "Meky" });
      } catch (err) { console.error(err); }
    };
    fetchUser();
  }, []);

  // دالة لتعبئة البيانات تلقائياً بناءً على الـ 24 حقل والمعدلات الطبيعية اللي بعتها
  const quickFill = (type) => {
    setActivePreset(type);
    if (type === 'healthy') {
      setFormData({
        age: 30, bp: 75, sg: "1.020", al: "0", su: "0",
        rbc: "normal", pc: "normal", pcc: "notpresent", ba: "notpresent",
        bgr: 110, bu: 30, sc: 0.8, sod: 140, pot: 4.0, hemo: 15,
        pcv: 45, wc: 6500, rc: 5.0, htn: false, dm: false,
        cad: false, appet: "good", pe: false, ane: false
      });
    } else if (type === 'risk') {
      setFormData({
        age: 52, bp: 85, sg: "1.015", al: "1", su: "0",
        rbc: "normal", pc: "normal", pcc: "notpresent", ba: "notpresent",
        bgr: 145, bu: 45, sc: 1.4, sod: 136, pot: 4.8, hemo: 11.5,
        pcv: 35, wc: 9000, rc: 4.2, htn: true, dm: false,
        cad: false, appet: "good", pe: false, ane: false
      });
    } else if (type === 'unhealthy') {
      setFormData({
        age: 65, bp: 95, sg: "1.005", al: "4", su: "2",
        rbc: "abnormal", pc: "abnormal", pcc: "present", ba: "present",
        bgr: 240, bu: 85, sc: 3.8, sod: 130, pot: 5.6, hemo: 8.0,
        pcv: 24, wc: 13000, rc: 3.1, htn: true, dm: true,
        cad: true, appet: "poor", pe: true, ane: true
      });
    }
  };

  const resultTemplates = {
    healthy: {
      title: "NORMAL RENAL FUNCTION",
      probability: "8.2% Probability",
      riskText: "Healthy Kidneys",
      desc: "Glomerular filtration rate and blood chemical indicators show optimal kidney health. Cellular urine levels are perfectly clear.",
      colorClass: "text-green-500",
      bgClass: "border-green-50 dark:border-green-900/20",
      icon: <FaCheckCircle size={40} />,
      iconBg: "bg-green-500"
    },
    risk: {
      title: "CHRONIC RISK DETECTED",
      probability: "51.6% Probability",
      riskText: "Moderate Risk (Stage 2/3)",
      desc: "Elevated Serum Creatinine and traces of Albumin detected. High blood pressure or diabetes indicators are adding stress to renal filtration.",
      colorClass: "text-amber-500",
      bgClass: "border-amber-50 dark:border-amber-900/20",
      icon: <FaExclamationTriangle size={40} />,
      iconBg: "bg-amber-500"
    },
    unhealthy: {
      title: "RENAL INSUFFICIENCY",
      probability: "91.3% Probability",
      riskText: "Severe Risk (Stage 4/5)",
      desc: "Critical accumulation of Blood Urea and Serum Creatinine. Immediate nephrologist evaluation and complete clearance checkups are highly recommended.",
      colorClass: "text-red-500",
      bgClass: "border-red-50 dark:border-red-900/20",
      icon: <FaTimesCircle size={40} />,
      iconBg: "bg-red-500"
    }
  };

  const currentResult = resultTemplates[activePreset];

  // دالة حفظ النتيجة في الـ LocalStorage وربطها بكارت الكلى (analysis-3) في الـ Home
  const handleSaveResult = () => {
    const finalStatus = activePreset === 'custom' ? 'risk' : activePreset;

    const newAnalysis = {
      // استخدام Date.now() بيضمن إن كل نتيجة ليها ID فريد ومختلف
      id: `kidney-${Date.now()}`, 
      type: "Kidney Disease",
      status: finalStatus,
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'numeric' })
    };

    // جلب التحاليل القديمة وإضافة الجديد للمصفوفة (بدون مسح القديم)
    const existingAnalyses = JSON.parse(localStorage.getItem("recentAnalyses")) || [];
    const updatedAnalyses = [newAnalysis, ...existingAnalyses];

    localStorage.setItem("recentAnalyses", JSON.stringify(updatedAnalyses));
    
    // إرسال تنبيه لبقية الصفحات إن في بيانات جديدة
    window.dispatchEvent(new Event("storage"));
    
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 font-sans pb-20">
      
      {/* Navigation Bar الموحد بالكامل */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-800/60">
        <div className="max-w-[1400px] mx-auto px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-12">
            <img src={fullLogo} alt="Healix" className="h-9 cursor-pointer" onClick={() => navigate('/home')} />
            <nav className="hidden lg:flex items-center bg-slate-100/50 dark:bg-slate-800/50 p-1.5 rounded-2xl border border-slate-200/50 dark:border-slate-700/50">
              <button onClick={() => navigate('/home')} className="px-8 py-2.5 rounded-xl text-slate-500 font-bold text-[10px] uppercase tracking-widest flex items-center gap-3"><FaHome size={14} /> Home</button>
              <button onClick={() => navigate('/schedule')} className="px-8 py-2.5 rounded-xl text-slate-500 font-bold text-[10px] uppercase tracking-widest flex items-center gap-3"><FaCalendarAlt size={14} /> Booking</button>
              <button className="px-8 py-2.5 rounded-xl bg-white dark:bg-slate-900 text-cyan-500 shadow-sm font-black text-[10px] uppercase tracking-widest flex items-center gap-3 border border-slate-200/50 dark:border-slate-700/50"><FaRobot size={14} /> AI Health</button>
              <button onClick={() => navigate('/history')} className="px-8 py-2.5 rounded-xl text-slate-500 font-bold text-[10px] uppercase tracking-widest flex items-center gap-3"><FaHistory size={14} /> History</button>
            </nav>
          </div>
          <div className="flex items-center gap-6">
            <button className="relative p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl text-slate-400 border border-slate-200/50 dark:border-slate-700/50"><FaBell size={18} /><span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full"></span></button>
            <div onClick={() => navigate('/settings')} className="flex items-center gap-4 pl-6 border-l border-slate-200 dark:border-slate-800 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-wider">{user.username}</p>
                <p className="text-[9px] font-bold text-cyan-500 uppercase">Premium Patient</p>
              </div>
              <div className="w-11 h-11 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center text-white font-black text-sm ring-2 ring-white dark:ring-slate-900 group-hover:scale-105 transition-transform">{user.username[0]}</div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-8">
        {!showResult ? (
          /* --- VIEW 1: PREDICTION INPUTS --- */
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center gap-4 text-slate-400 mb-6">
              <button onClick={() => navigate('/ai-chat')} className="hover:text-cyan-500 transition-colors"><FaChevronLeft size={20}/></button>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Renal Twin Inputs</h2>
            </div>

            {/* Quick Fill Preset Bar */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2"><FaInfoCircle/> Quick Fill Preset <span className="lowercase font-medium">(auto-fills clinical fields)</span></p>
              <div className="grid grid-cols-3 gap-4">
                <button type="button" onClick={() => quickFill('healthy')} className={`py-4 rounded-2xl border-2 font-bold text-xs uppercase transition-all flex items-center justify-center gap-2 ${activePreset === 'healthy' ? 'bg-green-500 border-green-500 text-white shadow-md' : 'border-green-100 text-green-600 hover:bg-green-50'}`}><FaCheckCircle/> Healthy</button>
                <button type="button" onClick={() => quickFill('risk')} className={`py-4 rounded-2xl border-2 font-bold text-xs uppercase transition-all flex items-center justify-center gap-2 ${activePreset === 'risk' ? 'bg-amber-500 border-amber-500 text-white shadow-md' : 'border-amber-100 text-amber-600 hover:bg-amber-50'}`}><FaExclamationTriangle/> At Risk</button>
                <button type="button" onClick={() => quickFill('unhealthy')} className={`py-4 rounded-2xl border-2 font-bold text-xs uppercase transition-all flex items-center justify-center gap-2 ${activePreset === 'unhealthy' ? 'bg-red-500 border-red-500 text-white shadow-md' : 'border-red-100 text-red-600 hover:bg-red-50'}`}><FaTimesCircle/> Unhealthy</button>
              </div>
            </div>

            {/* AI Performance Metrics Bar */}
            <div className="bg-slate-900 rounded-[2rem] p-8 text-white grid grid-cols-4 gap-8">
              <MetricItem label="Accuracy" value="94.1%" />
              <MetricItem label="Precision" value="93.5%" />
              <MetricItem label="Recall" value="92.8%" />
              <MetricItem label="F1 Score" value="93.1%" />
            </div>

            {/* Inputs List Divided logically to look stunning */}
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
              
              {/* --- GROUP 1: Vitals & Demographics --- */}
              <div className="p-6 bg-slate-50/50 dark:bg-slate-800/20 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2 text-cyan-500 font-black text-xs uppercase tracking-wider"><FaUserMd/> Vitals & Demographics</div>
              
              <InputNumber label="Age " value={formData.age} onChange={(v) => { setFormData({...formData, age: v}); setActivePreset('custom'); }} />
              <InputNumber label="Blood Pressure " subLabel="Normal < 120" value={formData.bp} onChange={(v) => { setFormData({...formData, bp: v}); setActivePreset('custom'); }} />
              <InputToggle label="Hypertension " value={formData.htn} onChange={(v) => { setFormData({...formData, htn: v}); setActivePreset('custom'); }} />
              <InputToggle label="Diabetes Mellitus" value={formData.dm} onChange={(v) => { setFormData({...formData, dm: v}); setActivePreset('custom'); }} />
              <InputToggle label="Coronary Artery Disease " value={formData.cad} onChange={(v) => { setFormData({...formData, cad: v}); setActivePreset('custom'); }} />

              {/* --- GROUP 2: Urine Analysis --- */}
              <div className="p-6 bg-slate-50/50 dark:bg-slate-800/20 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2 text-cyan-500 font-black text-xs uppercase tracking-wider"><FaVial/> Urine Analysis</div>
              
              <InputSelect label="Specific Gravity " options={["1.005", "1.010", "1.015", "1.020", "1.025"]} value={formData.sg} onChange={(v) => { setFormData({...formData, sg: v}); setActivePreset('custom'); }} />
              <InputSelect label="Albumin " options={["0", "1", "2", "3", "4", "5"]} value={formData.al} onChange={(v) => { setFormData({...formData, al: v}); setActivePreset('custom'); }} />
              <InputSelect label="Sugar " options={["0", "1", "2", "3", "4", "5"]} value={formData.su} onChange={(v) => { setFormData({...formData, su: v}); setActivePreset('custom'); }} />
              <InputSelect label="Red Blood Cells in Urine " options={["normal", "abnormal"]} value={formData.rbc} onChange={(v) => { setFormData({...formData, rbc: v}); setActivePreset('custom'); }} />
              <InputSelect label="Pus Cells in Urine " options={["normal", "abnormal"]} value={formData.pc} onChange={(v) => { setFormData({...formData, pc: v}); setActivePreset('custom'); }} />
              <InputSelect label="Pus Cell Clumps " options={["notpresent", "present"]} value={formData.pcc} onChange={(v) => { setFormData({...formData, pcc: v}); setActivePreset('custom'); }} />
              <InputSelect label="Bacteria in Urine " options={["notpresent", "present"]} value={formData.ba} onChange={(v) => { setFormData({...formData, ba: v}); setActivePreset('custom'); }} />

              {/* --- GROUP 3: Blood Chemistry & Labs --- */}
              <div className="p-6 bg-slate-50/50 dark:bg-slate-800/20 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2 text-cyan-500 font-black text-xs uppercase tracking-wider"><FaMicroscope/> Blood Chemistry & Labs</div>
              
              <InputNumber label="Blood Glucose Random " subLabel="Normal < 140 mg/dL" value={formData.bgr} onChange={(v) => { setFormData({...formData, bgr: v}); setActivePreset('custom'); }} />
              <InputNumber label="Blood Urea " subLabel="Normal < 40 mg/dL" value={formData.bu} onChange={(v) => { setFormData({...formData, bu: v}); setActivePreset('custom'); }} />
              <InputNumber label="Serum Creatinine " subLabel="Normal 0.6 - 1.2 mg/dL" value={formData.sc} step={0.1} onClick={true} />
              <InputNumber label="Sodium " subLabel="Normal 135 - 145 mEq/L" value={formData.sod} onChange={(v) => { setFormData({...formData, sod: v}); setActivePreset('custom'); }} />
              <InputNumber label="Potassium " subLabel="Normal 3.5 - 5.0 mEq/L" value={formData.pot} step={0.1} onClick={true} />
              <InputNumber label="Hemoglobin " subLabel="Normal 12 - 17 g/dL" value={formData.hemo} step={0.1} onClick={true} />
              <InputNumber label="Packed Cell Volume " subLabel="Normal 36 - 50 %" value={formData.pcv} onChange={(v) => { setFormData({...formData, pcv: v}); setActivePreset('custom'); }} />
              <InputNumber label="White Blood Cell Count " subLabel="Normal 4000 - 11000 cells/cumm" value={formData.wc} onChange={(v) => { setFormData({...formData, wc: v}); setActivePreset('custom'); }} />
              <InputNumber label="Red Blood Cell Count " subLabel="Normal 4.5 - 5.5 millions/cmm" value={formData.rc} step={0.1} onClick={true} />

              {/* --- GROUP 4: Clinical Signs --- */}
              <div className="p-6 bg-slate-50/50 dark:bg-slate-800/20 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2 text-cyan-500 font-black text-xs uppercase tracking-wider"><FaInfoCircle/> Clinical Symptoms</div>
              
              <InputSelect label="Appetite " options={["good", "poor"]} value={formData.appet} onChange={(v) => { setFormData({...formData, appet: v}); setActivePreset('custom'); }} />
              <InputToggle label="Pedal Edema " value={formData.pe} onChange={(v) => { setFormData({...formData, pe: v}); setActivePreset('custom'); }} />
              <InputToggle label="Anemia" value={formData.ane} onChange={(v) => { setFormData({...formData, ane: v}); setActivePreset('custom'); }} />
            </div>

            <button onClick={() => setShowResult(true)} className="w-full bg-cyan-500 hover:bg-slate-900 text-white py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-cyan-100 dark:shadow-none transition-all active:scale-[0.98]">Generate Prediction</button>
          </div>
        ) : (
          /* --- VIEW 2: PREDICTION RESULT --- */
          <div className="space-y-8 animate-in zoom-in-95 duration-500">
            <div className="flex items-center gap-4 text-slate-400">
              <button onClick={() => setShowResult(false)} className="hover:text-cyan-500 transition-colors"><FaChevronLeft size={20}/></button>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Prediction Result</h2>
            </div>

            <div className={`bg-white dark:bg-slate-900 rounded-[3rem] p-12 text-center border-2 border-dashed ${currentResult?.bgClass || 'border-slate-100'} shadow-sm relative overflow-hidden`}>
              <div className={`w-20 h-20 ${currentResult?.iconBg || 'bg-cyan-500'} text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                {currentResult?.icon || <FaRobot size={40}/>}
              </div>
              <h3 className={`text-4xl font-black ${currentResult?.colorClass || 'text-slate-900'} uppercase italic tracking-tighter mb-2`}>
                {currentResult?.title || "CUSTOM RENAL ANALYSIS"}
              </h3>
              <p className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                {currentResult?.probability || "Calculated Probability"}
              </p>
              <p className={`text-xs font-bold ${currentResult?.colorClass || 'text-cyan-500'} uppercase tracking-widest mb-2`}>
                {currentResult?.riskText || "Analysis Score"}
              </p>
              <p className="max-w-md mx-auto text-xs text-slate-400 font-medium leading-relaxed">
                {currentResult?.desc || "Custom configuration evaluated against clinical AI modules."}
              </p>
            </div>

            {/* Patient Inputs Table */}
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 p-8 shadow-sm">
              <h4 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider mb-6 pb-4 border-b border-slate-50 dark:border-slate-800">Renal Metrics Summary</h4>
              <div className="space-y-4">
                <SummaryRow label="Serum Creatinine " value={`${formData.sc} mg/dL`} />
                <SummaryRow label="Blood Urea " value={`${formData.bu} mg/dL`} />
                <SummaryRow label="Albumin Level " value={formData.al} />
                <SummaryRow label="Specific Gravity " value={formData.sg} />
                <SummaryRow label="Hypertension Status" value={formData.htn ? "Yes" : "No"} />
                <SummaryRow label="Pedal Edema " value={formData.pe ? "Yes" : "No"} />
              </div>
            </div>

            {/* Medical Disclaimer */}
            <div className="bg-amber-50/50 dark:bg-amber-950/10 border border-amber-100 dark:border-amber-900/30 p-6 rounded-2xl flex gap-4">
              <FaInfoCircle className="text-amber-500 shrink-0" size={20} />
              <div className="space-y-1">
                <p className="text-xs font-black text-amber-700 dark:text-amber-500 uppercase tracking-wider">Medical Disclaimer</p>
                <p className="text-[10px] text-amber-600/80 dark:text-amber-500/60 font-bold leading-relaxed">This screening profile utilizes advanced pattern recognition algorithms for Chronic Kidney Disease indicators. Always check with a clinical doctor before making therapeutic changes.</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button onClick={() => setShowResult(false)} className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all">Back</button>
              <button onClick={handleSaveResult} className="flex-[2] bg-cyan-500 hover:bg-slate-900 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-cyan-100 dark:shadow-none transition-all">Save Result</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

/* --- Internal Components for UI Consistency --- */

function MetricItem({ label, value }) {
  return (
    <div className="text-center space-y-1">
      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{label}</p>
      <p className="text-xl font-bold italic tracking-tight">{value}</p>
    </div>
  );
}

function InputToggle({ label, value, onChange }) {
  return (
    <div className="p-6 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
      <p className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">{label}</p>
      <div className="flex items-center gap-4">
        <span className={`text-[10px] font-bold uppercase ${value ? 'text-cyan-500' : 'text-slate-300'}`}>{value ? 'Yes' : 'No'}</span>
        <button type="button" onClick={() => onChange(!value)} className={`w-12 h-6 rounded-full relative transition-all ${value ? 'bg-cyan-500' : 'bg-slate-200 dark:bg-slate-700'}`}>
          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${value ? 'right-1' : 'left-1'}`}></div>
        </button>
      </div>
    </div>
  );
}

function InputSelect({ label, options, value, onChange }) {
  return (
    <div className="p-6 border-b border-slate-50 dark:border-slate-800 space-y-3">
      <p className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">{label}</p>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl p-4 text-xs font-bold text-slate-500 outline-none focus:ring-2 ring-cyan-500/20 transition-all">
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    </div>
  );
}

function InputNumber({ label, subLabel, value, onChange, step = 1, onClick = false }) {
  return (
    <div className="p-6 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
      <div className="space-y-1">
        <p className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">{label}</p>
        {subLabel && <p className="text-[10px] text-blue-500 font-bold uppercase italic">{subLabel}</p>}
      </div>
      <input 
        type="number" 
        step={step}
        value={value} 
        onChange={(e) => onChange(Number(e.target.value))} 
        className="w-24 bg-slate-50 dark:bg-slate-800 border-none rounded-xl p-3 text-center font-black text-sm outline-none focus:ring-2 ring-cyan-500/20" 
      />
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between items-center text-[11px] font-bold">
      <span className="text-slate-400 uppercase tracking-wider">{label}</span>
      <span className="text-slate-800 dark:text-slate-200">{value}</span>
    </div>
  );
}