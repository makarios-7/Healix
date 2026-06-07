import { Link, useNavigate } from "react-router-dom";
// تم تعطيل الـ authService مؤقتاً للتطوير بدون Backend
// import { authService } from "../services/api";
import {
  FaArrowLeft,
  FaUserMd,
  FaEnvelope,
  FaIdCard,
  FaEye,
  FaEyeSlash,
  FaCalendarAlt,
  FaLock,
  FaStethoscope
} from "react-icons/fa";
import { useState } from "react";
import fullLogo from "../assets/full logo update.jpg";

export default function DoctorSignUp() {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    licenseNumber: "",
    dob: "",
    specializationId: "1",
    password: "",
    verifyPassword: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 1. التحقق من تطابق الباسورد محلياً
    if (formData.password !== formData.verifyPassword) {
      setError("PASSWORDS DO NOT MATCH!");
      return;
    }

    setLoading(true);
    
    // محاكاة تأخير السيرفر لمدة ثانية واحدة
    setTimeout(() => {
      try {
        // 2. توليد بيانات الدخول وحقنها فوراً في الـ Local Storage لتخطي خطوة الـ Login
        const mockToken = "mock-jwt-token-healix-2026-xyz";
        const doctorName = formData.username || "Doctor";

        localStorage.setItem("token", mockToken);
        localStorage.setItem("selectedRole", "doctor"); // يتطابق مع حماية App.jsx
        localStorage.setItem("user_name", doctorName);
        localStorage.setItem("user_role", "Doctor"); // للمفاتيح القديمة إن وجدت

        // 3. التوجيه الفوري لـ Dashboard الطبيب ليرى النتيجة مباشرة
        navigate("/doctor-home");

      } catch {
        // تم إلغاء متغير الـ err لمنع ظهور الـ ESLint Warnings
        setError("REGISTRATION FAILED DURING LOCAL SIMULATION");
      } finally {
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-6 selection:bg-[#0B8ED9] selection:text-white transition-all duration-300">
      <div className="w-full max-w-[600px] bg-[#1E293B] border-4 border-[#0B8ED9] rounded-[3rem] p-8 md:p-12 shadow-[15px_15px_0px_0px_#000] relative overflow-hidden">
        
        {/* Back Button */}
        <button 
          onClick={() => navigate("/role-selection")} 
          className="absolute left-6 top-8 text-slate-500 hover:text-[#0B8ED9] transition-all"
        >
          <FaArrowLeft size={20} />
        </button>

        {/* Logo Section */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-white p-2 rounded-xl border-4 border-black mb-3 shadow-[4px_4px_0px_0px_#0B8ED9]">
            <img src={fullLogo} alt="Healix" className="h-10" />
          </div>
          <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">
            Practitioner <span className="text-[#0B8ED9]">Portal</span>
          </h2>
          <p className="text-[9px] font-bold uppercase italic text-slate-400 tracking-[0.25em] mt-1">Empower your practice with Healix AI</p>
        </div>

        {/* Error Box */}
        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border-2 border-red-500 border-dashed rounded-xl text-red-500 text-[10px] font-black uppercase text-center animate-pulse">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Full Name */}
          <AuthField label="Full Name" icon={<FaUserMd />}>
            <input
              type="text"
              name="username"
              required
              placeholder="DR. MEKY KHALED"
              className="auth-input"
              onChange={handleChange}
            />
          </AuthField>

          {/* Email & License Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AuthField label="Professional Email" icon={<FaEnvelope />}>
              <input
                type="email"
                name="email"
                required
                placeholder="MEKY@CLINIC.COM"
                className="auth-input"
                onChange={handleChange}
              />
            </AuthField>
            <AuthField label="License No." icon={<FaIdCard />}>
              <input
                type="text"
                name="licenseNumber"
                required
                placeholder="ID-123456"
                className="auth-input"
                onChange={handleChange}
              />
            </AuthField>
          </div>

          {/* Specialization & DOB Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AuthField label="Specialization" icon={<FaStethoscope />}>
              <select
                name="specializationId"
                value={formData.specializationId}
                required
                className="auth-input appearance-none cursor-pointer"
                onChange={handleChange}
              >
                <option value="1">Cardiology</option>
                <option value="2">Pediatrics</option>
                <option value="3">Neurology</option>
                <option value="4">Internal Medicine</option>
              </select>
            </AuthField>
            <AuthField label="Date of Birth" icon={<FaCalendarAlt />}>
              <input
                type="date"
                name="dob"
                required
                className="auth-input"
                onChange={handleChange}
              />
            </AuthField>
          </div>

          {/* Passwords Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AuthField label="Password" icon={<FaLock />}>
              <input
                type={showPass ? "text" : "password"}
                name="password"
                required
                placeholder="••••••••"
                className="auth-input"
                onChange={handleChange}
              />
            </AuthField>
            <AuthField label="Confirm" icon={<FaLock />}>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  name="verifyPassword"
                  required
                  placeholder="••••••••"
                  className="auth-input pr-12"
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#0B8ED9] hover:text-white"
                  onClick={() => setShowPass(!showPass)}
                >
                  {showPass ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                </button>
              </div>
            </AuthField>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-[#0B8ED9] text-white font-black italic uppercase py-5 rounded-2xl border-4 border-black shadow-[6px_6px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 active:scale-95 transition-all text-xl mt-4 disabled:opacity-50"
          >
            {loading ? "PROCESSING..." : "Complete Registration"}
          </button>

          <p className="text-center text-[11px] font-bold uppercase italic text-slate-500 pt-2">
            Already a member?{" "}
            <Link to="/login" className="text-[#0B8ED9] hover:underline underline-offset-4">Login here</Link>
          </p>
        </form>
      </div>

      {/* Tailwind Custom Styles for Input Persistence */}
      <style dangerouslySetInnerHTML={{ __html: `
        .auth-input {
          width: 100%;
          background-color: #0F172A;
          border: 4px solid #334155;
          border-radius: 1rem;
          padding: 1rem 1rem 1rem 3.5rem;
          font-weight: 800;
          font-style: italic;
          color: white !important;
          outline: none;
          transition: all 0.3s;
        }
        .auth-input:focus {
          border-color: #0B8ED9;
          box-shadow: 5px 5px 0px 0px #0B8ED9;
        }
        .auth-input::placeholder {
          color: #475569;
        }
        input:-webkit-autofill,
        input:-webkit-autofill:hover, 
        input:-webkit-autofill:focus {
          -webkit-text-fill-color: white !important;
          -webkit-box-shadow: 0 0 0px 1000px #0F172A inset !important;
          transition: background-color 5000s ease-in-out 0s;
        }
      `}} />
    </div>
  );
}

function AuthField({ label, icon, children }) {
  return (
    <div className="space-y-1 group">
      <label className="block text-[10px] font-black text-[#0B8ED9] uppercase italic tracking-widest ml-2">{label}</label>
      <div className="relative">
        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#0B8ED9] group-focus-within:text-white transition-colors z-10">
          {icon}
        </div>
        {children}
      </div>
    </div>
  );
}