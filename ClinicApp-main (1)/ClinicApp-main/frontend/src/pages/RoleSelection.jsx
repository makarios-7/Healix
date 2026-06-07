import { useNavigate, Link } from "react-router-dom";
import { FaUserInjured, FaUserMd, FaArrowLeft } from "react-icons/fa"; 
import fullLogo from "../assets/full logo update.jpg";

export default function RoleSelection() {
    const navigate = useNavigate();

    const handleRoleSelect = (role) => {
        // تخزين الدور المختار
        localStorage.setItem("selectedRole", role);
        
        // التوجيه بناءً على الاختيار
        if (role === "patient") {
            navigate("/signup");
        } else {
            navigate("/doctor-signup");
        }
    };

    return (
        <div className="min-h-screen bg-[var(--bg-app)] flex items-center justify-center px-4 transition-all duration-300 selection:bg-[#0B8ED9] selection:text-white">
            <div className="bg-[var(--bg-card)] w-full max-w-[500px] p-10 rounded-[2.5rem] shadow-2xl shadow-blue-100/20 dark:shadow-none border border-[var(--border)] animate-in fade-in zoom-in duration-500">

                {/* Header */}
                <div className="relative mb-12">
                    <button 
                        onClick={() => navigate("/")} 
                        className="absolute left-0 top-1/2 -translate-y-1/2 p-3 text-gray-400 hover:text-[#0B8ED9] hover:bg-blue-50 dark:hover:bg-slate-800 rounded-full transition-all"
                        title="Back to Home"
                    >
                        <FaArrowLeft size={18} />
                    </button>
                    <div className="flex justify-center">
                        <img 
                            src={fullLogo} 
                            alt="Healix Logo" 
                            className="h-20 object-contain rounded-xl shadow-[4px_4px_0px_0px_#0B8ED9] border-2 border-slate-900" 
                        />
                    </div>
                </div>

                <div className="text-center mb-10">
                    <h2 className="text-3xl font-black italic uppercase tracking-tighter text-slate-900 dark:text-white">
                        Choose Your <span className="text-[#0B8ED9]">Path</span>
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 font-bold uppercase italic text-[10px] tracking-widest">
                        Are you seeking care or providing it?
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    {/* Patient Card */}
                    <RoleCard 
                        title="Patient"
                        desc="Track health & AI diagnosis"
                        icon={<FaUserInjured size={28} />}
                        onClick={() => handleRoleSelect("patient")}
                        delay="delay-100"
                    />

                    {/* Doctor Card */}
                    <RoleCard 
                        title="Doctor"
                        desc="Manage patients & insights"
                        icon={<FaUserMd size={28} />}
                        onClick={() => handleRoleSelect("doctor")}
                        delay="delay-200"
                    />
                </div>

                <p className="text-center mt-12 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase italic tracking-wider">
                    Already have an account?{" "}
                    <Link to="/login" className="text-[#0B8ED9] font-black hover:underline underline-offset-4 transition-all">
                        Log in
                    </Link>
                </p>
            </div>
        </div>
    );
}

// كود الكارت عشان يبقى أنضف (Reusable Component)
function RoleCard({ title, desc, icon, onClick, delay }) {
    return (
        <button
            onClick={onClick}
            className={`flex-1 group relative flex flex-col items-center justify-center p-8 border-4 border-slate-900 dark:border-white rounded-[2rem] bg-white dark:bg-slate-800 hover:border-[#0B8ED9] hover:dark:border-[#0B8ED9] transition-all duration-500 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 animate-in slide-in-from-bottom-5 ${delay}`}
        >
            <div className="w-16 h-16 bg-blue-100 dark:bg-slate-700 text-[#0B8ED9] rounded-2xl flex items-center justify-center mb-4 group-hover:bg-[#0B8ED9] group-hover:text-white transition-all duration-500 border-2 border-slate-900">
                {icon}
            </div>
            <span className="text-xl font-black italic uppercase tracking-tight text-slate-900 dark:text-white group-hover:text-[#0B8ED9]">
                {title}
            </span>
            <p className="text-[9px] font-bold uppercase italic text-center text-slate-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {desc}
            </p>
        </button>
    );
}