import { useState, useEffect } from "react";
import { 
  FaArrowLeft, FaFileMedical, FaDna, FaCheckCircle, 
  FaHeartbeat, FaShieldAlt, FaStethoscope, FaUsers, FaAward, FaCommentDots, FaPhoneAlt
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { aiService } from "../services/api";

export default function NewAnalysis() {
  const navigate = useNavigate();
  const [disease, setDisease] = useState("heart");
  const [formData, setFormData] = useState({});
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [resultData, setResultData] = useState(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) navigate('/login');
  }, [navigate]);

  const diseaseOptions = [
    { id: "heart", name: "Heart Disease", icon: <FaHeartbeat /> },
    { id: "diabetes", name: "Diabetes", icon: <FaFileMedical /> },
    { id: "kidney", name: "Kidney Disease", icon: <FaStethoscope /> }
  ];

  const featureConfig = {
    heart: [
      { id: "HadAngina", label: "Chest Pain (Angina)?", type: "select", options: ["No", "Yes"] },
      { id: "BMI", label: "BMI (Body Mass Index)", type: "number", step: "0.1" },
      { id: "SmokerStatus", label: "Smoking Status", type: "select", options: ["Never smoked", "Former smoker", "Current smoker"] },
      { id: "AgeCategory", label: "Age Category", type: "select", options: ["Age 18 to 24", "Age 40 to 44", "Age 65 to 69"] }
    ],
    diabetes: [
      { id: "HbA1c_level", label: "HbA1c Level", type: "number", step: "0.1" },
      { id: "blood_glucose_level", label: "Blood Glucose Level", type: "number" },
      { id: "age", label: "Age", type: "number" },
      { id: "bmi", label: "BMI", type: "number", step: "0.1" }
    ],
    kidney: [
      { id: "bp", label: "Blood Pressure", type: "number" },
      { id: "sg", label: "Specific Gravity", type: "number", step: "0.001" },
      { id: "hemo", label: "Hemoglobin", type: "number", step: "0.1" }
    ]
  };

  const handleInputChange = (id, value, type) => {
    // تحويل القيمة لرقم لو الـ input نوعه number لضمان توافق Python
    const finalValue = type === "number" ? parseFloat(value) : value;
    setFormData({ ...formData, [id]: finalValue });
  };

  const handleStartAnalysis = async () => {
    setIsScanning(true);
    setProgress(10);
    setError("");
    setResultData(null);
    setShowResult(false);

    try {
      // الـ Defaults اللي أنت عاملها ممتازة جداً
      const heartDefaults = {
        AlcoholDrinkers: "No", BlindOrVisionDifficulty: "No", ChestScan: "No", CovidPos: "No",
        DeafOrHardOfHearing: "No", DifficultyConcentrating: "No", DifficultyDressingBathing: "No",
        DifficultyErrands: "No", DifficultyWalking: "No", Sex: "Male", SleepHours: 7,
        PhysicalActivities: "Yes", HadStroke: "No", HadAsthma: "No", HadDiabetes: "No",
        RaceEthnicityCategory: "White only, Non-Hispanic", GeneralHealth: "Very good"
      };

      const kidneyDefaults = {
        al: 1, su: 0, rbc: "normal", pc: "normal", pcc: "notpresent", ba: "notpresent",
        bgr: 121, bu: 36, sc: 1.2, sod: 137, pot: 4, htn: "no", dm: "no", cad: "no",
        appet: "good", pe: "no", ane: "no"
      };

      const diabetesDefaults = { smoking_history: "never", hypertension: 0, gender: "Female", heart_disease: 0 };

      let predictionData = { ...formData };
      if (disease === "heart") predictionData = { ...heartDefaults, ...formData };
      if (disease === "kidney") predictionData = { ...kidneyDefaults, ...formData };
      if (disease === "diabetes") predictionData = { ...diabetesDefaults, ...formData };

      setProgress(40);
      const result = await aiService.predict(disease, predictionData);
      
      setProgress(100);
      setResultData(result);
      setTimeout(() => {
        setIsScanning(false);
        setShowResult(true);
      }, 500);

    } catch (err) {
      console.error("AI Error:", err);
      setError(err.message || "AI Engine failed. Check FastAPI on port 8000.");
      setIsScanning(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-app)] text-[var(--text-main)] font-sans pb-10">
      
      {/* Background Decor */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-[120px] -z-10"></div>

      <header className="flex items-center justify-between p-6 max-w-4xl mx-auto">
        <button onClick={() => navigate("/home")} className="w-12 h-12 bg-white/70 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 hover:bg-white transition-all">
          <FaArrowLeft />
        </button>
        <div className="text-center">
          <h1 className="text-xl font-extrabold tracking-tight">New Analysis</h1>
          <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">Healix AI Engine</p>
        </div>
        <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-600 border border-blue-500/20">
          <FaShieldAlt />
        </div>
      </header>

      <main className="max-w-xl mx-auto p-6 space-y-8 animate-in fade-in slide-in-from-bottom duration-500">
        
        {/* Step 1: Selection */}
        <section className="bg-white/40 backdrop-blur-xl border border-white/20 rounded-[2.5rem] p-8 shadow-xl shadow-blue-900/5">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-black shadow-lg shadow-blue-500/30">1</div>
            <h2 className="text-sm font-bold opacity-70 uppercase tracking-wider">Select Analysis Type</h2>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {diseaseOptions.map(opt => (
              <button 
                key={opt.id}
                onClick={() => { setDisease(opt.id); setFormData({}); }}
                className={`flex flex-col items-center justify-center p-4 rounded-3xl border-2 transition-all gap-2 ${disease === opt.id ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-white border-gray-50 text-gray-400 hover:border-blue-100'}`}
              >
                <div className="text-xl">{opt.icon}</div>
                <span className="text-[9px] font-black uppercase tracking-tighter">{opt.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Step 2: Features */}
        <section className="bg-white/40 backdrop-blur-xl border border-white/20 rounded-[2.5rem] p-8 shadow-xl shadow-blue-900/5">
           <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-black shadow-lg shadow-blue-500/30">2</div>
            <h2 className="text-sm font-bold opacity-70 uppercase tracking-wider">Enter Biological Data</h2>
          </div>
          
          <div className="space-y-4">
            {featureConfig[disease].map(field => (
              <div key={field.id} className="space-y-1.5">
                <label className="text-[10px] font-black uppercase text-gray-400 ml-1">{field.label}</label>
                {field.type === "select" ? (
                  <select 
                    className="w-full bg-white border border-gray-100 rounded-2xl p-4 outline-none focus:ring-4 focus:ring-blue-500/5 transition-all font-bold text-sm"
                    value={formData[field.id] || ""}
                    onChange={(e) => handleInputChange(field.id, e.target.value, "select")}
                  >
                    <option value="" disabled>Select Option</option>
                    {field.options.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : (
                  <input 
                    type="number"
                    step={field.step || "1"}
                    className="w-full bg-white border border-gray-100 rounded-2xl p-4 outline-none focus:ring-4 focus:ring-blue-500/5 transition-all font-bold text-sm"
                    placeholder={`Enter ${field.label}`}
                    value={formData[field.id] || ""}
                    onChange={(e) => handleInputChange(field.id, e.target.value, "number")}
                  />
                )}
              </div>
            ))}
          </div>
        </section>

        <button 
          onClick={handleStartAnalysis}
          disabled={Object.keys(formData).length < featureConfig[disease].length || isScanning}
          className={`w-full py-5 rounded-3xl font-black text-sm uppercase tracking-widest transition-all shadow-2xl ${ Object.keys(formData).length >= featureConfig[disease].length && !isScanning ? 'bg-gradient-to-r from-blue-600 to-blue-400 text-white shadow-blue-500/40 hover:scale-[1.02] active:scale-95' : 'bg-gray-200 text-white cursor-not-allowed'}`}
        >
          {isScanning ? `Analyzing... ${progress}%` : "Run AI Prediction"}
        </button>
        {error && <p className="text-red-500 text-[10px] font-black text-center mt-4 uppercase tracking-widest">⚠️ {error}</p>}
      </main>

      {/* Loading Overlay */}
      {isScanning && (
        <div className="fixed inset-0 bg-white/90 backdrop-blur-md z-[100] flex flex-col items-center justify-center p-12">
          <div className="relative w-32 h-32">
             <div className="absolute inset-0 border-4 border-blue-100 rounded-full"></div>
             <div className="absolute inset-0 border-t-4 border-blue-600 rounded-full animate-spin"></div>
             <div className="absolute inset-0 flex items-center justify-center">
                <FaDna className="text-blue-600 text-3xl animate-pulse" />
             </div>
          </div>
          <h2 className="mt-8 text-xl font-black tracking-tight text-slate-800 uppercase">Processing Health Model</h2>
          <p className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.3em] mt-2">Computing Probability...</p>
        </div>
      )}

      {/* Results Dashboard */}
      {showResult && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[110] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-lg rounded-[3rem] p-10 shadow-2xl animate-in zoom-in duration-300 max-h-[90vh] overflow-y-auto">
            
            <div className="text-center mb-8">
               <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-100">
                  <FaFileMedical size={30} />
               </div>
               <h2 className="text-2xl font-black text-slate-800 tracking-tight uppercase">AI Analysis Results</h2>
               <p className="text-[10px] text-blue-500 font-bold uppercase mt-1 tracking-widest">Generated by Healix Core</p>
            </div>

            <div className={`bg-gradient-to-br ${resultData?.prediction === 1 ? 'from-orange-500 to-red-500' : 'from-green-500 to-emerald-500'} rounded-3xl p-6 text-white mb-8 shadow-xl relative overflow-hidden`}>
               <div className="relative z-10 text-center">
                  <p className="text-[10px] font-black uppercase opacity-80">Final Prediction</p>
                  <h3 className="text-4xl font-black italic my-2">
                    {resultData?.prediction === 1 ? "HIGH RISK" : "LOW RISK"}
                  </h3>
                  <p className="text-[10px] font-bold bg-white/20 py-1 px-4 rounded-full inline-block">
                    Confidence Score: {((resultData?.probability || 0) * 100).toFixed(1)}%
                  </p>
               </div>
               <FaHeartbeat size={100} className="absolute -right-4 -bottom-4 opacity-10" />
            </div>

            <div className="space-y-3 mb-8">
               <ResultRow label="Detection Result" value={resultData?.prediction === 1 ? "Positive" : "Negative"} color={resultData?.prediction === 1 ? "text-red-500" : "text-green-500"} />
               <ResultRow label="Analysis Type" value={disease.toUpperCase()} color="text-blue-500" />
            </div>

            <button onClick={() => setShowResult(false)} className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-all">
               Close Report
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ResultRow({ label, value, color }) {
  return (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
      <h4 className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{label}</h4>
      <p className={`text-sm font-black ${color}`}>{value}</p>
    </div>
  );
}