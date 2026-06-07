import { useState, useEffect } from "react"; 
import { useNavigate } from "react-router-dom";
import { 
  FaStethoscope, FaMicroscope, FaPills, FaHeartbeat, FaArrowRight,
  FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaEnvelope, 
  FaPhoneAlt, FaMapMarkerAlt, FaAmbulance, FaChevronDown
} from "react-icons/fa";
import fullLogo from "../assets/full logo update.jpg";
// import { authService } from "../services/api"; // افترضنا وجوده للربط لاحقاً

export default function Services() {
  const navigate = useNavigate();
  const [expandedService, setExpandedService] = useState(null);
  const [services, setServices] = useState([]); // داتا الباك اند هتنزل هنا
  const [isLoading, setIsLoading] = useState(true);

  // مصفوفة احتياطية (Fallback) في حال الباك اند لسه مش جاهز
  const staticServices = [
    {
      id: "ai",
      icon: <FaStethoscope />,
      title: "AI Consultations",
      tag: "Automation",
      desc: "Real-time symptom analysis using our proprietary Healix-V3 engine.",
      details: "Our AI engine analyzes thousands of medical papers in seconds to provide you with a preliminary diagnostic report.",
      highlight: false
    },
    {
      id: "lab",
      icon: <FaMicroscope />,
      title: "Digital Laboratory",
      tag: "Precision",
      desc: "Advanced bloodwork and imaging analysis with 99.9% precision.",
      details: "Get your results in record time. Our digital lab is integrated with cloud technology.",
      highlight: true
    },
    {
      id: "pharmacy",
      icon: <FaPills />,
      title: "Smart Pharmacy",
      tag: "Logistics",
      desc: "Automated prescription management and delivery system.",
      details: "Never miss a dose. Our system syncs with your doctor's prescriptions and automatically schedules deliveries.",
      highlight: false
    },
    {
      id: "monitoring",
      icon: <FaHeartbeat />,
      title: "Vitals Monitoring",
      tag: "Live Sync",
      desc: "24/7 remote monitoring for chronic conditions with emergency protocols.",
      details: "Using IoT wearable integration, our medical team monitors your heart rate and oxygen levels in real-time.",
      highlight: false
    }
  ];

  useEffect(() => {
    // محاكاة لطلب الباك اند
    const fetchServices = async () => {
      setIsLoading(true);
      try {
        // هنا هتحط نداء الـ API الحقيقي مستقبلاً:
        // const response = await authService.getServices();
        // setServices(response.data);
        
        // حالياً هنستخدم البيانات الثابتة
        setServices(staticServices);
      } catch (err) {
        console.error("Failed to fetch services", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchServices();
  }, []);

  const toggleDetails = (id) => {
    setExpandedService(expandedService === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-white font-sans flex flex-col transition-colors duration-300">
      
      {/* 1. Navigation Bar */}
      <nav className="sticky top-0 z-[100] bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border-b-4 border-slate-900 dark:border-white px-6 md:px-16 py-4">
        <div className="max-w-[1920px] mx-auto flex justify-between items-center">
          <div className="flex items-center group cursor-pointer" onClick={() => navigate('/')}>
            <img 
              src={fullLogo} 
              alt="Healix" 
              className="h-12 md:h-16 w-auto rounded-xl border-2 border-slate-900 dark:border-white shadow-[4px_4px_0px_0px_#0B8ED9] group-hover:-translate-y-1 transition-all"
            />
          </div>

          <div className="hidden lg:flex items-center gap-10">
            {['Home', 'About', 'Services', 'Contact'].map((item) => (
              <button 
                key={item}
                onClick={() => navigate(item === 'Home' ? '/' : `/${item.toLowerCase()}`)}
                className={`font-black uppercase italic text-sm tracking-tighter transition-all relative group ${item === 'Services' ? 'text-[#0B8ED9]' : 'hover:text-[#0B8ED9]'}`}
              >
                {item}
                <span className={`absolute -bottom-1 left-0 h-1.5 bg-[#0B8ED9] transition-all rounded-full ${item === 'Services' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </button>
            ))}
          </div>

          <button 
            onClick={() => navigate('/login')}
            className="bg-[#0B8ED9] text-white px-8 py-3 rounded-xl font-black uppercase italic text-sm border-2 border-slate-900 shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
          >
            Access Portal
          </button>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Header Section */}
        <section className="max-w-7xl mx-auto px-8 py-20 text-center space-y-6">
          <div className="inline-flex items-center gap-3 bg-white dark:bg-slate-800 border-2 border-slate-900 dark:border-white px-5 py-2 rounded-full font-black uppercase italic text-[10px] shadow-[4px_4px_0px_0px_#0B8ED9]">
             <FaStethoscope className="text-[#0B8ED9]" /> Core Capabilities
          </div>
          <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase leading-[0.85] py-4">
            Next-Gen <br /><span className="text-[#0B8ED9] not-italic">Medical</span> Hub
          </h1>
        </section>

        {/* Services Grid */}
        <section className="max-w-7xl mx-auto px-8 pb-32">
          {isLoading ? (
            <div className="text-center font-black italic animate-pulse text-2xl">LOADING_SYSTEM_DATA...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {services.map((service) => (
                <ServiceCard 
                  key={service.id}
                  {...service}
                  isExpanded={expandedService === service.id}
                  onToggle={() => toggleDetails(service.id)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Info Cards - Adjusted for better spacing */}
        <section className="px-6 md:px-12 relative z-20 mb-20">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 border-4 border-slate-900 dark:border-white rounded-[3rem] overflow-hidden shadow-[20px_20px_0px_0px_#0B8ED9] bg-white dark:bg-slate-900">
            <EnhancedInfoCard icon={<FaPhoneAlt />} title="Emergency" detail="122" primary />
            <EnhancedInfoCard icon={<FaMapMarkerAlt />} title="Location" detail="6th October, Giza" />
            <EnhancedInfoCard icon={<FaAmbulance />} title="Ambulance" detail="123" primary />
          </div>
        </section>
      </main>

      {/* Footer (Simplified for brevity) */}
      <footer className="bg-slate-900 text-white py-20 px-8 border-t-8 border-[#0B8ED9]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div>
            <img src={fullLogo} alt="Logo" className="h-12 mb-6 mx-auto md:mx-0 rounded-lg" />
            <p className="text-xs font-bold uppercase italic opacity-60">Architecting the future of bio-integrated systems.</p>
          </div>
          <div className="flex flex-col gap-4 uppercase font-black italic text-sm">
             <span className="text-[#0B8ED9]">Contact_Support:</span>
             <p>support@healix.ai</p>
             <p>+20 100 000 000</p>
          </div>
          <div className="flex justify-center md:justify-end gap-4">
            <SocialIcon icon={<FaFacebookF />} />
            <SocialIcon icon={<FaTwitter />} />
            <SocialIcon icon={<FaInstagram />} />
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- Sub Components ---

function ServiceCard({ icon, title, desc, details, tag, highlight, isExpanded, onToggle }) {
  return (
    <div className={`group p-10 rounded-[3.5rem] border-4 border-slate-900 dark:border-white transition-all duration-500 shadow-[10px_10px_0px_0px_#000] dark:shadow-[10px_10px_0px_0px_#0B8ED9] ${highlight ? 'bg-[#0B8ED9] text-white border-[#0B8ED9]' : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white'}`}>
      <div className="flex justify-between items-start mb-8">
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] ${highlight ? 'bg-white text-[#0B8ED9]' : 'bg-[#0B8ED9] text-white'}`}>
          {icon}
        </div>
        <span className={`text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full border-2 ${highlight ? 'border-white/40 text-white' : 'border-slate-900 dark:border-white text-slate-900 dark:text-white'}`}>
          {tag}
        </span>
      </div>
      
      <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-4 leading-none">{title}</h3>
      <p className={`text-[11px] font-bold uppercase italic tracking-wider leading-relaxed mb-6 ${highlight ? 'text-white/80' : 'text-slate-500'}`}>
        {desc}
      </p>

      <div className={`overflow-hidden transition-all duration-500 ${isExpanded ? 'max-h-40 opacity-100 mb-6' : 'max-h-0 opacity-0'}`}>
        <p className={`p-5 rounded-2xl border-2 border-slate-900/10 text-[10px] font-bold uppercase italic leading-relaxed ${highlight ? 'bg-white/10 text-white' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}>
          {details}
        </p>
      </div>

      <button 
        onClick={onToggle}
        className={`flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] hover:gap-4 transition-all ${highlight ? 'text-white' : 'text-[#0B8ED9]'}`}
      >
        {isExpanded ? '[ CLOSE_INFO ]' : '[ VIEW_DETAILS ]'} <FaChevronDown className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
      </button>
    </div>
  );
}

function EnhancedInfoCard({ icon, title, detail, primary }) {
  return (
    <div className={`p-10 flex flex-col items-center gap-6 group transition-all duration-500 ${primary ? 'bg-[#0B8ED9] text-white' : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white'} lg:border-r-4 border-b-4 lg:border-b-0 border-slate-900 dark:border-white last:border-0`}>
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl border-4 border-slate-900 shadow-[6px_6px_0px_0px_#000] group-hover:-rotate-12 transition-transform ${primary ? 'bg-white text-[#0B8ED9]' : 'bg-[#0B8ED9] text-white'}`}>
        {icon}
      </div>
      <div className="text-center">
        <h3 className="font-black uppercase italic text-xl mb-1 tracking-tighter">{title}</h3>
        <p className="font-bold text-lg opacity-80 uppercase tracking-tighter">{detail}</p>
      </div>
    </div>
  );
}

function SocialIcon({ icon }) {
  return (
    <div className="w-10 h-10 bg-white text-slate-900 border-2 border-slate-900 flex items-center justify-center rounded-lg shadow-[3px_3px_0px_0px_#0B8ED9] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer">
      {icon}
    </div>
  );
}