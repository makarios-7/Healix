import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaEnvelope, FaLock, FaUser, FaEye, FaEyeSlash, FaArrowLeft } from "react-icons/fa";
import { authService } from "../services/api";
import fullLogo from "../assets/full logo update.jpg";

export default function SignUp() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");
    if (formData.password !== formData.confirmPassword) {
      setError("PASSWORDS DO NOT MATCH!");
      return;
    }
    setLoading(true);
    try {
      const nameParts = formData.username.trim().split(" ");
      const payload = {
        UserName: formData.username.replace(/\s+/g, '_').toLowerCase(),
        Email: formData.email,
        Password: formData.password,
        PhoneNumber: "01000000000",
        Person: {
          FirstName: nameParts[0] || "User",
          LastName: nameParts.slice(1).join(" ") || "Patient",
          DateOfBirth: "1990-01-01",
          Gender: 0,
          Address: "Cairo"
        }
      };
      await authService.register(payload);
      alert("ACCOUNT CREATED!");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "REGISTRATION FAILED");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-6 transition-all duration-300">
      <div className="w-full max-w-[480px] bg-[#1E293B] border-4 border-[#0B8ED9] rounded-[3rem] p-10 shadow-[15px_15px_0px_0px_#000] relative">
        
        {/* Back Button */}
        <button onClick={() => navigate(-1)} className="absolute left-8 top-10 text-white/50 hover:text-[#0B8ED9] transition-colors">
            <FaArrowLeft size={20} />
        </button>

        <div className="flex flex-col items-center mb-10">
          <div className="bg-white p-2 rounded-2xl border-4 border-black mb-4 shadow-[4px_4px_0px_0px_#0B8ED9]">
            <img src={fullLogo} alt="Healix" className="h-12" />
          </div>
          <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">
            Create <span className="text-[#0B8ED9]">Account</span>
          </h2>
          <p className="text-[10px] font-bold uppercase italic text-slate-400 tracking-[0.2em] mt-2">Join the future of healthcare</p>
        </div>

        <form onSubmit={handleSignUp} className="space-y-6">
          
          <AuthInput 
            label="Full Name" icon={<FaUser />} type="text" placeholder="MEKY KHALED"
            value={formData.username} onChange={(v) => setFormData({...formData, username: v})}
          />

          <AuthInput 
            label="Email Address" icon={<FaEnvelope />} type="email" placeholder="MEKY@HEALIX.AI"
            value={formData.email} onChange={(v) => setFormData({...formData, email: v})}
          />

          <div className="relative">
            <AuthInput 
                label="Password" icon={<FaLock />} type={showPassword ? "text" : "password"} placeholder="********"
                value={formData.password} onChange={(v) => setFormData({...formData, password: v})}
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-5 bottom-5 text-[#0B8ED9] hover:text-white transition-colors">
                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
            </button>
          </div>

          <AuthInput 
            label="Confirm Password" icon={<FaLock />} type="password" placeholder="********"
            value={formData.confirmPassword} onChange={(v) => setFormData({...formData, confirmPassword: v})}
          />

          {error && (
            <div className="p-4 bg-red-500/10 border-4 border-red-500 rounded-2xl animate-pulse text-center">
              <p className="text-[10px] text-red-500 font-black italic uppercase">{error}</p>
            </div>
          )}

          <button 
            type="submit" disabled={loading}
            className="w-full bg-[#0B8ED9] text-white font-black italic uppercase py-5 rounded-2xl border-4 border-black shadow-[6px_6px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 active:scale-95 transition-all text-xl disabled:opacity-50"
          >
            {loading ? "CREATING..." : "Sign Up Now"}
          </button>
        </form>

        <p className="mt-10 text-center text-xs font-bold uppercase italic text-slate-400">
          Already have an account? <Link to="/login" className="text-[#0B8ED9] font-black hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}

// --- المكون السحري لحل مشكلة اللون ---
function AuthInput({ label, icon, type, placeholder, value, onChange }) {
    return (
        <div className="space-y-2">
            <label className="text-[10px] font-black uppercase italic tracking-widest ml-2 text-[#0B8ED9]">{label}</label>
            <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#0B8ED9] group-focus-within:text-white transition-colors">
                    {icon}
                </div>
                <input 
                    type={type} 
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="
                        w-full 
                        bg-[#0F172A] 
                        border-4 border-slate-700 
                        focus:border-[#0B8ED9] 
                        rounded-2xl py-4 pl-14 pr-6 
                        font-bold italic outline-none 
                        
                        /* هنا الحل: تحديد لون الخط بوضوح */
                        text-white 
                        placeholder:text-slate-600
                        
                        /* منع المتصفح من تغيير اللون في الـ Autofill */
                        autofill:shadow-[inset_0_0_0px_1000px_#0F172A]
                        autofill:text-fill-white
                        
                        transition-all
                    "
                    required
                />
            </div>
        </div>
    );
}