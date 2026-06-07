import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaChevronLeft, FaBell, FaRobot, FaExclamationTriangle, 
  FaCheck, FaTimes, FaUserCircle, FaHome, FaRegClock, FaBrain, FaThLarge 
} from "react-icons/fa";

export default function DriveAI() {
  const navigate = useNavigate();
  const [agreement, setAgreement] = useState(null);

  // بيانات التحاليل من الصورة
  const labResults = [
    { param: "Glucose (Fasting)", result: "6.2", unit: "mmol/L", range: "4.0 - 5.6", high: true },
    { param: "ALT", result: "45", unit: "U/L", range: "0 - 35", high: true },
    { param: "AST", result: "50", unit: "U/L", range: "0 - 35", high: true },
    { param: "WBC", result: "8.5", unit: "x10^9/L", range: "3.5 - 10", high: false },
    { param: "Hemoglobin (Hb)", result: "140", unit: "g/L", range: "120 - 170", high: false },
  ];

  return (
    <div className="min-h-screen bg-[#F4F8FA] text-slate-800 font-sans pb-24">
      {/* Header الموحد للنظام */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-100 px-6 py-2.5 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/doctor-home")} className="p-2 hover:bg-slate-100 rounded-full text-slate-500">
            <FaChevronLeft size={16} />
          </button>
          <span className="text-[#0B8ED9] font-black text-xl flex items-center gap-2">
            <span className="w-2 h-6 bg-[#0B8ED9] rounded-full"></span> Healix
          </span>
        </div>

        <nav className="hidden md:flex items-center bg-slate-50 p-1 rounded-xl border">
          <button onClick={() => navigate("/doctor-home")} className="px-4 py-2 text-xs font-bold text-slate-400">Home</button>
          <button onClick={() => navigate("/doctor-home")} className="px-4 py-2 text-xs font-bold text-slate-400">Schedule</button>
          <button onClick={() => navigate("/drive-ai")} className="px-4 py-2 text-xs font-bold bg-white text-[#0B8ED9] shadow-sm rounded-lg">Drive AI</button>
          <button onClick={() => navigate("/doctor-home")} className="px-4 py-2 text-xs font-bold text-slate-400">Records</button>
          <button onClick={() => navigate("/doctor-profile")} className="px-4 py-2 text-xs font-bold text-slate-400">Profile</button>
        </nav>

        <div className="flex items-center gap-3">
          <button className="p-2 text-slate-400 relative"><FaBell size={18} /></button>
          <div className="w-8 h-8 bg-[#0B8ED9] text-white font-bold rounded-lg flex items-center justify-center text-xs">DR</div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-6 pt-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <FaRobot className="text-[#00BCD4]" /> AI Agent Results
          </h1>
        </div>

        {/* كارت المريض Marcus Chen */}
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 font-bold">MC</div>
              <div>
                <h2 className="font-bold text-slate-800">Marcus Chen</h2>
                <p className="text-[10px] text-slate-400 font-medium">Submitted 10 hours ago</p>
              </div>
            </div>
            <span className="bg-orange-50 text-orange-600 text-[10px] font-black px-3 py-1 rounded-full uppercase">Pending Review</span>
          </div>

          {/* الجدول مطابق للصورة */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[11px] font-black text-slate-400 uppercase border-b border-slate-50">
                  <th className="pb-3 pl-2">Submitted Lab Results</th>
                  <th className="pb-3">Result</th>
                  <th className="pb-3">Unit</th>
                  <th className="pb-3">Reference Range</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {labResults.map((row, i) => (
                  <tr key={i} className="text-sm font-semibold">
                    <td className="py-4 pl-2 text-slate-700">{row.param}</td>
                    <td className={`py-4 flex items-center gap-2 ${row.high ? 'text-red-500' : 'text-slate-800'}`}>
                      {row.result} {row.high && <span className="text-[10px]">▲</span>}
                    </td>
                    <td className="py-4 text-slate-400 text-xs">{row.unit}</td>
                    <td className="py-4 text-slate-400 text-xs">{row.range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* قسم AI Preliminary Analysis */}
        <div className="bg-[#E0F7FA] border border-cyan-100 p-5 rounded-2xl">
          <h3 className="text-xs font-black text-cyan-800 uppercase tracking-widest mb-3 flex items-center gap-2">
            <FaExclamationTriangle /> AI Preliminary Analysis
          </h3>
          <ul className="space-y-2 text-sm font-bold text-cyan-900 opacity-90">
            <li className="flex items-start gap-2">
              <span className="mt-1">•</span>
              <p><span className="text-cyan-600">Possible Mild Hepatic Stress / Pre-diabetes:</span> Elevated fasting glucose indicates impaired glucose tolerance. Mild elevation in ALT and AST suggests early hepatic stress. Recommend follow-up HbA1c and ultrasound. Confidence: High.</p>
            </li>
          </ul>
        </div>

        {/* سؤال الموافقة */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-2">
          <p className="text-xs font-bold text-slate-500 italic">Do you agree with this analysis?</p>
          <div className="flex gap-4">
            <button 
              onClick={() => setAgreement('agree')}
              className={`flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-lg transition-all ${agreement === 'agree' ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:bg-slate-100'}`}
            >
              <FaCheck /> Agree
            </button>
            <button 
              onClick={() => setAgreement('disagree')}
              className={`flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-lg transition-all ${agreement === 'disagree' ? 'bg-red-500 text-white' : 'text-slate-400 hover:bg-slate-100'}`}
            >
              <FaTimes /> Disagree
            </button>
          </div>
        </div>

        {/* ملاحظات الطبيب */}
        <div className="space-y-3">
          <h4 className="text-xs font-black text-slate-700 uppercase tracking-wider ml-1">Doctor's Report / Clinical Notes:</h4>
          <textarea 
            rows={4}
            className="w-full bg-white border border-slate-100 rounded-2xl p-4 text-sm font-medium outline-none focus:ring-2 ring-[#00BCD4]/20 shadow-sm"
            placeholder="Write your professional assessment here..."
          />
        </div>

        {/* أزرار الإجراءات السفلية */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-12">
          <button className="py-4 bg-[#017E84] text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-lg hover:opacity-95">
            Submit Report
          </button>
          <button className="py-4 bg-white border border-slate-100 text-slate-600 font-black text-xs uppercase tracking-widest rounded-2xl shadow-sm hover:bg-slate-50">
            Request Visit
          </button>
        </div>
      </main>
    </div>
  );
}