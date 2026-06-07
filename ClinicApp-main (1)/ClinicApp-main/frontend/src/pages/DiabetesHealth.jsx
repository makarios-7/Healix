import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaChevronLeft, FaBell, FaHome, FaCalendarAlt, FaRobot, FaHistory, 
  FaInfoCircle, FaExclamationTriangle, FaCheckCircle, FaTimesCircle 
} from "react-icons/fa";
import { authService } from "../services/api"; 
import fullLogo from "../assets/full logo update.jpg"; 

export default function DiabetesHealth() {
  const navigate = useNavigate();
  const [showResult, setShowResult] = useState(false); // التبديل بين الفورم والنتيجة بنفس أسلوب صفحة القلب
  const [user, setUser] = useState({ username: "Meky" });
  
  // الـ Preset الافتراضي لصفحة السكري
  const [activePreset, setActivePreset] = useState("unhealthy"); 

  // 1. الحالة (State) المخصصة لمدخلات السكري بالإنجليزية
  const [formData, setFormData] = useState({
    gender: "Male",
    age: 65,
    hypertension: true,
    heart_disease: true,
    smoking_history: "Current smoker",
    bmi: 32.4,
    HbA1c_level: 7.1,
    blood_glucose_level: 145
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

  // 💡 2. دالة التعبئة التلقائية المخصصة لمرض السكري بناءً على معطياتك
  const quickFill = (type) => {
    setActivePreset(type);
    if (type === 'healthy') {
      setFormData({
        gender: "Female",
        age: 25,
        hypertension: false,
        heart_disease: false,
        smoking_history: "Never smoked",
        bmi: 22.5,
        HbA1c_level: 5.2,
        blood_glucose_level: 90
      });
    } else if (type === 'risk') {
      setFormData({
        gender: "Male",
        age: 50,
        hypertension: false,
        heart_disease: false,
        smoking_history: "Former smoker",
        bmi: 28.1,
        HbA1c_level: 6.1,
        blood_glucose_level: 115
      });
    } else if (type === 'unhealthy') {
      setFormData({
        gender: "Male",
        age: 65,
        hypertension: true,
        heart_disease: true,
        smoking_history: "Current smoker",
        bmi: 32.4,
        HbA1c_level: 7.1,
        blood_glucose_level: 145
      });
    }
  };

  // 3. كائن النتيجة المخصص لمرض السكري
  const resultTemplates = {
    healthy: {
      title: "HEALTHY",
      probability: "8% Probability",
      riskText: "Low Risk",
      desc: "Fantastic! Your clinical metrics indicate your HbA1c and glucose blood levels are perfectly balanced within the optimal benchmark parameters.",
      colorClass: "text-green-500",
      bgClass: "border-green-50 dark:border-green-900/20",
      icon: <FaCheckCircle size={40} />,
      iconBg: "bg-green-500"
    },
    risk: {
      title: "AT RISK",
      probability: "48% Probability",
      riskText: "Moderate Risk",
      desc: "Warning. Borderline metrics identified. Elevated glucose or metabolic BMI index flags a borderline prediabetic concern. Preventive adjustments recommended.",
      colorClass: "text-amber-500",
      bgClass: "border-amber-50 dark:border-amber-900/20",
      icon: <FaExclamationTriangle size={40} />,
      iconBg: "bg-amber-500"
    },
    unhealthy: {
      title: "UNHEALTHY",
      probability: "91% Probability",
      riskText: "Critical Risk",
      desc: "Urgent. High metabolic threshold breached. Strong glycemic signatures indicative of diabetes detected. Prompt consultation with an endocrinologist is highly recommended.",
      colorClass: "text-red-500",
      bgClass: "border-red-50 dark:border-red-900/20",
      icon: <FaTimesCircle size={40} />,
      iconBg: "bg-red-500"
    }
  };

  const currentResult = resultTemplates[activePreset];

  const handleSaveResult = () => {
    const finalStatus = activePreset === 'custom' ? 'risk' : activePreset;

    const newAnalysis = {
      // استخدام ID فريد يعتمد على الوقت لضمان تعدد السجلات
      id: `diabetes-${Date.now()}`, 
      type: "Diabetes",
      status: finalStatus,
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'numeric' })
    };

    const existingAnalyses = JSON.parse(localStorage.getItem("recentAnalyses")) || [];
    
    // إضافة التحليل الجديد في مقدمة المصفوفة
    const updatedAnalyses = [newAnalysis, ...existingAnalyses];

    localStorage.setItem("recentAnalyses", JSON.stringify(updatedAnalyses));
    
    // تفعيل حدث التحديث للصفحات المستمعة (Home/History)
    window.dispatchEvent(new Event("storage"));
    
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 font-sans pb-20">
      
      {/* Navigation Bar الموحد والـ Dynamic الاسم */}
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
              <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Diabetes Inputs</h2>
            </div>

            {/* Quick Fill Preset Bar المتطابق تماماً */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2"><FaInfoCircle/> Quick Fill Preset <span className="lowercase font-medium">(auto-fills all fields)</span></p>
              <div className="grid grid-cols-3 gap-4">
                <button 
                  onClick={() => quickFill('healthy')} 
                  className={`py-4 rounded-2xl border-2 font-bold text-xs uppercase transition-all flex items-center justify-center gap-2 ${activePreset === 'healthy' ? 'bg-green-500 border-green-500 text-white shadow-md' : 'border-green-100 text-green-600 hover:bg-green-50'}`}
                >
                  <FaCheckCircle/> Healthy
                </button>
                <button 
                  onClick={() => quickFill('risk')} 
                  className={`py-4 rounded-2xl border-2 font-bold text-xs uppercase transition-all flex items-center justify-center gap-2 ${activePreset === 'risk' ? 'bg-amber-500 border-amber-500 text-white shadow-md' : 'border-amber-100 text-amber-600 hover:bg-amber-50'}`}
                >
                  <FaExclamationTriangle/> At Risk
                </button>
                <button 
                  onClick={() => quickFill('unhealthy')} 
                  className={`py-4 rounded-2xl border-2 font-bold text-xs uppercase transition-all flex items-center justify-center gap-2 ${activePreset === 'unhealthy' ? 'bg-red-500 border-red-500 text-white shadow-md' : 'border-red-100 text-red-600 hover:bg-red-50'}`}
                >
                  <FaTimesCircle/> Unhealthy
                </button>
              </div>
            </div>

            {/* AI Performance Metrics Bar ثبات الـ UI */}
            <div className="bg-slate-900 rounded-[2rem] p-8 text-white grid grid-cols-4 gap-8">
              <MetricItem label="Accuracy" value="95.4%" />
              <MetricItem label="Precision" value="94.8%" />
              <MetricItem label="Recall" value="93.9%" />
              <MetricItem label="F1 Score" value="94.3%" />
            </div>

            {/* 💡 تخصيص قائمة الـ Inputs حسب تحليلات السكري المطلوبة */}
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
              <InputSelect label="Gender" options={["Male", "Female"]} value={formData.gender} onChange={(v) => { setFormData({...formData, gender: v}); setActivePreset('custom'); }} />
              
              {/* Age Input */}
              <div className="p-6 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">Age (years)</p>
                </div>
                <input type="number" value={formData.age} onChange={(e) => { setFormData({...formData, age: Number(e.target.value)}); setActivePreset('custom'); }} className="w-24 bg-slate-50 dark:bg-slate-800 border-none rounded-xl p-3 text-center font-black text-sm outline-none focus:ring-2 ring-cyan-500/20" />
              </div>

              <InputToggle label="Hypertension (High Blood Pressure)" value={formData.hypertension} onChange={(v) => { setFormData({...formData, hypertension: v}); setActivePreset('custom'); }} />
              <InputToggle label="Heart Disease History" value={formData.heart_disease} onChange={(v) => { setFormData({...formData, heart_disease: v}); setActivePreset('custom'); }} />
              <InputSelect label="Smoking History" options={["Never smoked", "Former smoker", "Current smoker"]} value={formData.smoking_history} onChange={(v) => { setFormData({...formData, smoking_history: v}); setActivePreset('custom'); }} />
              
              {/* BMI Input */}
              <div className="p-6 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">BMI (Body Mass Index)</p>
                  <p className="text-[10px] text-blue-500 font-bold uppercase italic">Normal: 18.5 - 24.9 | Obese: &gt;= 30</p>
                </div>
                <input type="number" step="0.1" value={formData.bmi} onChange={(e) => { setFormData({...formData, bmi: Number(e.target.value)}); setActivePreset('custom'); }} className="w-24 bg-slate-50 dark:bg-slate-800 border-none rounded-xl p-3 text-center font-black text-sm outline-none focus:ring-2 ring-cyan-500/20" />
              </div>

              {/* HbA1c Level Input */}
              <div className="p-6 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">HbA1c Level (%)</p>
                  <p className="text-[10px] text-amber-500 font-bold uppercase italic">Normal: &lt; 5.7 | Prediabetes: 5.7 - 6.4 | Diabetes: &gt;= 6.5</p>
                </div>
                <input type="number" step="0.1" value={formData.HbA1c_level} onChange={(e) => { setFormData({...formData, HbA1c_level: Number(e.target.value)}); setActivePreset('custom'); }} className="w-24 bg-slate-50 dark:bg-slate-800 border-none rounded-xl p-3 text-center font-black text-sm outline-none focus:ring-2 ring-cyan-500/20" />
              </div>

              {/* Blood Glucose Level Input */}
              <div className="p-6 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">Blood Glucose Level (mg/dL)</p>
                  <p className="text-[10px] text-red-500 font-bold uppercase italic">Normal: &lt; 100 | Diabetes: &gt; 126</p>
                </div>
                <input type="number" value={formData.blood_glucose_level} onChange={(e) => { setFormData({...formData, blood_glucose_level: Number(e.target.value)}); setActivePreset('custom'); }} className="w-24 bg-slate-50 dark:bg-slate-800 border-none rounded-xl p-3 text-center font-black text-sm outline-none focus:ring-2 ring-cyan-500/20" />
              </div>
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

            {/* كارت النتيجة المتغير ديناميكياً بنفس التصميم الدقيق */}
            <div className={`bg-white dark:bg-slate-900 rounded-[3rem] p-12 text-center border-2 border-dashed ${currentResult?.bgClass || 'border-slate-100'} shadow-sm relative overflow-hidden`}>
              <div className={`w-20 h-20 ${currentResult?.iconBg || 'bg-cyan-500'} text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                {currentResult?.icon || <FaRobot size={40}/>}
              </div>
              <h3 className={`text-4xl font-black ${currentResult?.colorClass || 'text-slate-900'} uppercase italic tracking-tighter mb-2`}>
                {currentResult?.title || "CUSTOM ANALYSIS"}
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

            {/* Patient Inputs Summary Table المخصصة لنتائج السكري */}
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 p-8 shadow-sm">
              <h4 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider mb-6 pb-4 border-b border-slate-50 dark:border-slate-800">Patient Inputs</h4>
              <div className="space-y-4">
                <SummaryRow label="Gender" value={formData.gender} />
                <SummaryRow label="Age" value={formData.age.toString()} />
                <SummaryRow label="Hypertension" value={formData.hypertension ? "Yes" : "No"} />
                <SummaryRow label="BMI Index" value={formData.bmi.toString()} />
                <SummaryRow label="HbA1c Level" value={`${formData.HbA1c_level}%`} />
                <SummaryRow label="Blood Glucose" value={`${formData.blood_glucose_level} mg/dL`} />
              </div>
            </div>

            {/* Medical Disclaimer الموحد */}
            <div className="bg-amber-50/50 dark:bg-amber-950/10 border border-amber-100 dark:border-amber-900/30 p-6 rounded-2xl flex gap-4">
              <FaInfoCircle className="text-amber-500 shrink-0" size={20} />
              <div className="space-y-1">
                <p className="text-xs font-black text-amber-700 dark:text-amber-500 uppercase tracking-wider">Medical Disclaimer</p>
                <p className="text-[10px] text-amber-600/80 dark:text-amber-500/60 font-bold leading-relaxed">This prediction is based on AI algorithms and should not be taken as a final medical diagnosis. Please consult with a healthcare professional.</p>
              </div>
            </div>

            {/* Action Buttons المتناسقة */}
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

/* --- Internal Components Mapped Perfectly --- */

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
        <button onClick={() => onChange(!value)} className={`w-12 h-6 rounded-full relative transition-all ${value ? 'bg-cyan-500' : 'bg-slate-200 dark:bg-slate-700'}`}>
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

function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between items-center text-[11px] font-bold">
      <span className="text-slate-400 uppercase tracking-wider">{label}</span>
      <span className="text-slate-800 dark:text-slate-200">{value}</span>
    </div>
  );
}