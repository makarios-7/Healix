import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { 
  FaEnvelope, FaLock, FaEye, FaEyeSlash, 
  FaArrowLeft, FaShieldAlt, FaFingerprint, FaExclamationTriangle
} from "react-icons/fa";
import fullLogo from "../assets/full logo update.jpg"; 
// تم تعطيل الـ authService مؤقتاً للتطوير بدون Backend
// import { authService } from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // :ad;محاكاة تأخير السيرفر لمدة ثانية واحدة لتجربة مستخدم واقعية جداً
    setTimeout(() => {
      try {
        // 1. توليد توكن وهمي (Mock Token) لتخطي حماية الـ ProtectedRoute
        const mockToken = "mock-jwt-token-healix-2026-xyz";
        localStorage.setItem("token", mockToken);

        // 2. فحص الإيميل المدخل لتحديد الـ Role تلقائياً
        const lowerEmail = email.toLowerCase();
        let role = "patient"; // الافتراضي مريض
        let name = email.split('@')[0];

        if (lowerEmail.includes("doctor")) {
          role = "doctor";
        }

        // 3. تخزين البيانات في الـ Local Storage بنفس المفاتيح الجديدة في App.jsx
        localStorage.setItem("selectedRole", role);
        localStorage.setItem("user_name", name);
        
        // حفظ المفاتيح القديمة أيضاً إذا كانت مستخدمة في صفحات الـ Dashboard لتجنب الـ Errors
        localStorage.setItem("user_role", role === "doctor" ? "Doctor" : "Patient");

        // 4. التوجيه الذكي للصفحة الصحيحة بناءً على الـ Role
        if (role === "doctor") {
          navigate("/doctor-home");
        } else {
          navigate("/home");
        }

      } catch {
        // تم التخلص من متغير الـ err هنا لحل الـ ESLint Warning بنجاح
        setError("Authentication failed during local simulation.");
      } finally {
        setLoading(false);
      }
    }, 1000); 
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col items-center justify-center p-6 font-sans relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#0B8ED9]/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `linear-gradient(#0B8ED9 1.5px, transparent 1.5px), linear-gradient(90deg, #0B8ED9 1.5px, transparent 1.5px)`, backgroundSize: '50px 50px' }}></div>

      {/* Back Button */}
      <button 
        onClick={() => navigate('/')}
        className="absolute top-8 left-8 flex items-center gap-3 font-black uppercase italic text-[10px] border-2 border-slate-200 px-6 py-3 rounded-full bg-white hover:border-[#0B8ED9] hover:text-[#0B8ED9] transition-all z-[100] tracking-[0.2em] shadow-sm text-slate-500"
      >
        <FaArrowLeft /> System.Exit()
      </button>

      <div className="relative w-full max-w-[480px] z-10">
        <div className="relative w-full bg-white border-4 border-slate-900 rounded-[3rem] p-10 md:p-14 shadow-[15px_15px_0px_0px_#0B8ED9] overflow-hidden">
          
          {/* Logo & Header */}
          <div className="flex flex-col items-center mb-10">
            <div className="w-20 h-20 bg-white border-4 border-slate-900 rounded-3xl flex items-center justify-center mb-6 shadow-[5px_5px_0px_0px_#0B8ED9]">
                <img src={fullLogo} alt="Healix" className="h-12 w-auto object-contain" />
            </div>
            <h2 className="text-3xl font-black italic tracking-tighter uppercase text-slate-900 text-center leading-tight">
              Login To <span className="text-[#0B8ED9] block text-xl not-italic tracking-[0.2em]">Your Account</span>
            </h2>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-2 border-red-500 rounded-2xl flex items-center gap-3 animate-bounce-short">
              <FaExclamationTriangle className="text-red-500" />
              <p className="text-[10px] font-black uppercase italic text-red-600 tracking-tight">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2 group">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#0B8ED9] ml-2">Secure_Access_Login</label>
              <div className="relative">
                <FaEnvelope className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0B8ED9] transition-colors" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="doctor@healix.ai أو patient@healix.ai"
                  className="login-input"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2 group">
              <div className="flex justify-between items-center px-2">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#0B8ED9]">Encrypted_Key</label>
                <FaShieldAlt className="text-[10px] text-[#0B8ED9]/40" />
              </div>
              <div className="relative">
                <FaLock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0B8ED9] transition-colors" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="login-input pr-16"
                  required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B8ED9]">
                  {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                </button>
              </div>
              <div className="text-right">
                <Link to="/forgot-password" className="text-[10px] font-bold text-slate-400 hover:text-[#0B8ED9] italic uppercase">Forget Password?</Link>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#0B8ED9] border-4 border-slate-900 py-5 rounded-2xl font-black uppercase italic tracking-widest text-white shadow-[6px_6px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 active:scale-95 transition-all text-lg disabled:opacity-50"
            >
              {loading ? "Authenticating..." : <span className="flex items-center justify-center gap-3">Login <FaFingerprint className="text-2xl" /></span>}
            </button>
          </form>

          <div className="mt-10 text-center">
            <Link to="/select-role" className="text-[11px] font-black uppercase tracking-widest text-slate-400 hover:text-[#0B8ED9]">
              Don't have an account? <span className="text-[#0B8ED9] underline underline-offset-4">Sign up</span>
            </Link>
          </div>
        </div>
      </div>

      {/* CSS لحل مشكلة اختفاء الحروف نهائياً */}
      <style dangerouslySetInnerHTML={{ __html: `
        .login-input {
          width: 100%;
          background-color: #F1F5F9; 
          border: 4px solid #0F172A; 
          border-radius: 1.25rem;
          padding: 1.25rem 1.25rem 1.25rem 3.5rem;
          font-weight: 800;
          font-style: italic;
          color: #0F172A !important; 
          outline: none;
          transition: all 0.2s;
        }
        .login-input:focus {
          background-color: #FFFFFF;
          border-color: #0B8ED9;
          box-shadow: 4px 4px 0px 0px #0B8ED9;
        }
        .login-input::placeholder {
          color: #94A3B8;
        }
        input:-webkit-autofill,
        input:-webkit-autofill:hover, 
        input:-webkit-autofill:focus {
          -webkit-text-fill-color: #0F172A !important;
          -webkit-box-shadow: 0 0 0px 1000px #F1F5F9 inset !important;
        }
      `}} />
    </div>
  );
}