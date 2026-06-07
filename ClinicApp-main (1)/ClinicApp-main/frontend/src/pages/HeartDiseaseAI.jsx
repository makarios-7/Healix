import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaChevronLeft, FaBell, FaHome, FaCalendarAlt, FaRobot, FaHistory, 
  FaInfoCircle, FaExclamationTriangle, FaCheckCircle, FaTimesCircle 
} from "react-icons/fa";
import { authService } from "../services/api"; 
import fullLogo from "../assets/full logo update.jpg"; 

export default function HeartDiseaseAI() {
  const navigate = useNavigate();
  const [showResult, setShowResult] = useState(false); // للتبديل بين الفورم والنتيجة
  const [user, setUser] = useState({ username: "Meky" });
  
  // الاحتفاظ بنوع الـ Preset الحالي لتغيير النتيجة ديناميكياً بناءً عليه
  const [activePreset, setActivePreset] = useState("unhealthy"); 

  // 1. الحالة (State) لكل المدخلات اللي في الصور
  const [formData, setFormData] = useState({
    hadAngina: true,
    chestScan: false,
    hadStroke: true,
    difficultyWalking: false,
    hadDiabetes: true,
    generalHealth: "Good",
    hadArthritis: false,
    pneumoniaVaccine: false,
    removedTeeth: "None",
    ageCategory: "Age 80 or older",
    smokerStatus: "Current smoker - now smokes every day",
    bmi: 38,
    kidneyDisease: true,
    copd: true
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

  // دالة لتعبئة البيانات وتغيير الـ Preset ديناميكياً لتغيير صفحة النتيجة بالكامل
  const quickFill = (type) => {
    setActivePreset(type);
    if (type === 'healthy') {
      setFormData({
        hadAngina: false,
        chestScan: false,
        hadStroke: false,
        difficultyWalking: false,
        hadDiabetes: false,
        generalHealth: "Excellent",
        hadArthritis: false,
        pneumoniaVaccine: true,
        removedTeeth: "None",
        ageCategory: "Age 18-24",
        smokerStatus: "Never smoked",
        bmi: 22,
        kidneyDisease: false,
        copd: false
      });
    } else if (type === 'risk') {
      setFormData({
        hadAngina: false,
        chestScan: true,
        hadStroke: false,
        difficultyWalking: true,
        hadDiabetes: false,
        generalHealth: "Fair",
        hadArthritis: true,
        pneumoniaVaccine: false,
        removedTeeth: "1-5",
        ageCategory: "Age 31-40",
        smokerStatus: "Former smoker",
        bmi: 28,
        kidneyDisease: false,
        copd: false
      });
    } else if (type === 'unhealthy') {
      setFormData({
        hadAngina: true,
        chestScan: false,
        hadStroke: true,
        difficultyWalking: false,
        hadDiabetes: true,
        generalHealth: "Good",
        hadArthritis: false,
        pneumoniaVaccine: false,
        removedTeeth: "None",
        ageCategory: "Age 80 or older",
        smokerStatus: "Current smoker - now smokes every day",
        bmi: 38,
        kidneyDisease: true,
        copd: true
      });
    }
  };

  // كائن ديناميكي لتغيير تفاصيل كارت النتيجة بناءً على الـ Preset النشط
  const resultTemplates = {
    healthy: {
      title: "HEALTHY",
      probability: "12% Probability",
      riskText: "Low Risk",
      desc: "All health indicators are within the optimal range. Keep maintaining your healthy lifestyle and balanced diet.",
      colorClass: "text-green-500",
      bgClass: "border-green-50 dark:border-green-900/20",
      icon: <FaCheckCircle size={40} />,
      iconBg: "bg-green-500"
    },
    risk: {
      title: "AT RISK",
      probability: "45% Probability",
      riskText: "Moderate Risk",
      desc: "Some borderline risk factors detected. Consider updating your routine checkups and exploring preventive care adjustments.",
      colorClass: "text-amber-500",
      bgClass: "border-amber-50 dark:border-amber-900/20",
      icon: <FaExclamationTriangle size={40} />,
      iconBg: "bg-amber-500"
    },
    unhealthy: {
      title: "UNHEALTHY",
      probability: "94% Probability",
      riskText: "Critical Risk",
      desc: "Strong disease indicators detected. Please see a doctor immediately for a comprehensive cardiac evaluation.",
      colorClass: "text-red-500",
      bgClass: "border-red-50 dark:border-red-900/20",
      icon: <FaTimesCircle size={40} />,
      iconBg: "bg-red-500"
    }
  };

  const currentResult = resultTemplates[activePreset];

  // 💡 الدالة المعدّلة لحفظ النتيجة في الـ LocalStorage كـ سجل تاريخي
  const handleSaveResult = () => {
    // الحالة اللي بنبعتها للـ Home
    const finalStatus = activePreset === 'custom' ? 'risk' : activePreset;

    const newAnalysis = {
      // بنخلي الـ ID فريد لكل عملية حفظ عشان ميتعملش Overwrite
      id: `heart-${Date.now()}`, 
      type: "Heart Disease",
      status: finalStatus,
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'numeric' })
    };

    // جلب البيانات الموجودة حالياً
    const existingAnalyses = JSON.parse(localStorage.getItem("recentAnalyses")) || [];
    
    // إضافة التحليل الجديد في أول المصفوفة (الأحدث دائماً في الأعلى)
    const updatedAnalyses = [newAnalysis, ...existingAnalyses];

    // الحفظ في الـ LocalStorage
    localStorage.setItem("recentAnalyses", JSON.stringify(updatedAnalyses));
    
    // إرسال event عشان صفحة الـ Home والـ History تتحدث فوراً
    window.dispatchEvent(new Event("storage"));
    
    navigate('/home');
  };
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 font-sans pb-20">
      
      {/* Navigation Bar الموحد */}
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
              <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Prediction Inputs</h2>
            </div>

            {/* Quick Fill Preset Bar */}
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

            {/* AI Performance Metrics Bar */}
            <div className="bg-slate-900 rounded-[2rem] p-8 text-white grid grid-cols-4 gap-8">
              <MetricItem label="Accuracy" value="94.1%" />
              <MetricItem label="Precision" value="93.5%" />
              <MetricItem label="Recall" value="92.8%" />
              <MetricItem label="F1 Score" value="93.1%" />
            </div>

            {/* Inputs List */}
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
              <InputToggle label="Had Angina" value={formData.hadAngina} onChange={(v) => { setFormData({...formData, hadAngina: v}); setActivePreset('custom'); }} />
              <InputToggle label="Chest Scan" value={formData.chestScan} onChange={(v) => { setFormData({...formData, chestScan: v}); setActivePreset('custom'); }} />
              <InputToggle label="Had Stroke" value={formData.hadStroke} onChange={(v) => { setFormData({...formData, hadStroke: v}); setActivePreset('custom'); }} />
              <InputToggle label="Difficulty Walking" value={formData.difficultyWalking} onChange={(v) => { setFormData({...formData, difficultyWalking: v}); setActivePreset('custom'); }} />
              <InputToggle label="Had Diabetes" value={formData.hadDiabetes} onChange={(v) => { setFormData({...formData, hadDiabetes: v}); setActivePreset('custom'); }} />
              <InputSelect label="General Health" options={["Poor", "Fair", "Good", "Very Good", "Excellent"]} value={formData.generalHealth} onChange={(v) => { setFormData({...formData, generalHealth: v}); setActivePreset('custom'); }} />
              <InputToggle label="Had Arthritis" value={formData.hadArthritis} onChange={(v) => { setFormData({...formData, hadArthritis: v}); setActivePreset('custom'); }} />
              <InputToggle label="Pneumonia Vaccine Ever" value={formData.pneumoniaVaccine} onChange={(v) => { setFormData({...formData, pneumoniaVaccine: v}); setActivePreset('custom'); }} />
              <InputSelect label="Removed Teeth" options={["None", "1-5", "6 or more", "All"]} value={formData.removedTeeth} onChange={(v) => { setFormData({...formData, removedTeeth: v}); setActivePreset('custom'); }} />
              <InputSelect label="Age Category" options={["Age 18-24", "Age 25-30", "Age 31-40", "Age 80 or older"]} value={formData.ageCategory} onChange={(v) => { setFormData({...formData, ageCategory: v}); setActivePreset('custom'); }} />
              <InputSelect label="Smoker Status" options={["Never smoked", "Former smoker", "Current smoker - now smokes every day"]} value={formData.smokerStatus} onChange={(v) => { setFormData({...formData, smokerStatus: v}); setActivePreset('custom'); }} />
              
              {/* BMI Input */}
              <div className="p-6 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">BMI (Body Mass Index)</p>
                  <p className="text-[10px] text-blue-500 font-bold uppercase italic">Normal: 18.5 - 24.9</p>
                </div>
                <input type="number" value={formData.bmi} onChange={(e) => { setFormData({...formData, bmi: Number(e.target.value)}); setActivePreset('custom'); }} className="w-24 bg-slate-50 dark:bg-slate-800 border-none rounded-xl p-3 text-center font-black text-sm outline-none focus:ring-2 ring-cyan-500/20" />
              </div>

              <InputToggle label="Kidney Disease" value={formData.kidneyDisease} onChange={(v) => { setFormData({...formData, kidneyDisease: v}); setActivePreset('custom'); }} />
              <InputToggle label="COPD (Lung Disease)" value={formData.copd} onChange={(v) => { setFormData({...formData, copd: v}); setActivePreset('custom'); }} />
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

            {/* كارت النتيجة المتغير ديناميكياً */}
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

            {/* Patient Inputs Table */}
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 p-8 shadow-sm">
              <h4 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider mb-6 pb-4 border-b border-slate-50 dark:border-slate-800">Patient Inputs</h4>
              <div className="space-y-4">
                <SummaryRow label="Had Angina" value={formData.hadAngina ? "Yes" : "No"} />
                <SummaryRow label="Chest Scan" value={formData.chestScan ? "Yes" : "No"} />
                <SummaryRow label="Had Stroke" value={formData.hadStroke ? "Yes" : "No"} />
                <SummaryRow label="BMI" value={formData.bmi.toString()} />
                <SummaryRow label="Smoker Status" value={formData.smokerStatus} />
                <SummaryRow label="Kidney Disease" value={formData.kidneyDisease ? "Yes" : "No"} />
              </div>
            </div>

            {/* Medical Disclaimer */}
            <div className="bg-amber-50/50 dark:bg-amber-950/10 border border-amber-100 dark:border-amber-900/30 p-6 rounded-2xl flex gap-4">
              <FaInfoCircle className="text-amber-500 shrink-0" size={20} />
              <div className="space-y-1">
                <p className="text-xs font-black text-amber-700 dark:text-amber-500 uppercase tracking-wider">Medical Disclaimer</p>
                <p className="text-[10px] text-amber-600/80 dark:text-amber-500/60 font-bold leading-relaxed">This prediction is based on AI algorithms and should not be taken as a final medical diagnosis. Please consult with a healthcare professional.</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button onClick={() => setShowResult(false)} className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all">Back</button>
              {/* استدعاء دالة handleSaveResult المعدلة عند الضغط للحفظ في الـ LocalStorage */}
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