import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import emailjs from "@emailjs/browser";
import { 
  FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, 
  FaArrowRight, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane, FaClock, FaCheckCircle
} from "react-icons/fa";
import fullLogo from "../assets/full logo update.jpg";

export default function Contact() {
  const navigate = useNavigate();
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false); // حالة النجاح

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(formRef.current);
    const templateParams = {
      name: formData.get('name'),     
      email: formData.get('email'),   
      title: formData.get('title'),   
      message: formData.get('message') 
    };

    emailjs.send(
      'service_kab086p',    
      'template_6irbl38',   
      templateParams, 
      'r7o3qnd5OuBbScau1'   
    )
    .then(() => {
        setSubmitted(true); // تفعيل حالة النجاح
        setTimeout(() => setSubmitted(false), 5000); // إخفاء الرسالة بعد 5 ثواني
        e.target.reset();
    }, (error) => {
        console.error("EmailJS Error:", error);
        alert("FAILED PLEASE TRY AGAIN");
    })
    .finally(() => setLoading(false));
  };

  return (
    <div className="min-h-screen bg-[var(--bg-app)] text-[var(--text-main)] font-sans flex flex-col animate-in fade-in duration-700">
      {/* 1. Navigation Bar */}
      <nav className="sticky top-0 z-[100] bg-[var(--bg-card)]/80 backdrop-blur-2xl border-b-4 border-slate-900 px-6 md:px-16 py-4">
        <div className="max-w-[1920px] mx-auto flex justify-between items-center">
          <div className="flex items-center group cursor-pointer" onClick={() => navigate('/')}>
            <img 
              src={fullLogo} 
              alt="Healix" 
              className="h-12 md:h-16 w-auto rounded-xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_#0B8ED9] group-hover:-translate-y-1 transition-all"
            />
          </div>

          <div className="hidden lg:flex items-center gap-12">
            <NavBtn label="Home" onClick={() => navigate('/')} />
            <NavBtn label="About" onClick={() => navigate('/about')} />
            <NavBtn label="Services" onClick={() => navigate('/services')} />
            <NavBtn label="Contact" active onClick={() => navigate('/contact')} />
          </div>

          <button 
            onClick={() => navigate('/login')}
            className="bg-[#0B8ED9] text-white px-10 py-3 rounded-xl font-black uppercase italic text-sm border-2 border-slate-900 shadow-[5px_5px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all active:scale-95"
          >
            Login
          </button>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-8 py-20 text-center">
          <span className="px-6 py-2 bg-white border-2 border-slate-900 rounded-full font-black uppercase italic text-[10px] shadow-[4px_4px_0px_0px_#0B8ED9] mb-8 inline-block">
            Support Center
          </span>
          <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter leading-tight uppercase mb-6">
            Let's Start a <br /><span className="text-[#0B8ED9] not-italic">Conversation</span>
          </h1>
        </section>

        {/* Content Section */}
        <section className="max-w-7xl mx-auto px-8 pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form Card */}
            <div className="bg-white dark:bg-slate-900 border-4 border-slate-900 dark:border-white p-10 md:p-14 rounded-[3.5rem] shadow-[15px_15px_0px_0px_rgba(11,142,217,0.1)] relative">
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full py-20 animate-in zoom-in">
                  <FaCheckCircle className="text-[#0B8ED9] text-8xl mb-6" />
                  <h3 className="text-3xl font-black uppercase italic">Message Sent!</h3>
                  <p className="text-slate-500 font-bold mt-2">We'll get back to you shortly.</p>
                </div>
              ) : (
                <>
                  <h2 className="text-4xl font-black uppercase italic mb-10 tracking-tighter decoration-[#0B8ED9] decoration-8 underline-offset-4">Send a Message</h2>
                  <form ref={formRef} onSubmit={sendEmail} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <InputField label="Your Name" name="name" placeholder="MOHAMMED KHALED" required />
                      <InputField label="Email Address" name="email" placeholder="MEKY@HEALIX.AI" type="email" required />
                    </div>
                    <InputField label="Subject" name="title" placeholder="HOW CAN WE HELP?" required />
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest ml-2 opacity-60">Message</label>
                      <textarea 
                        name="message"
                        rows="5" 
                        required
                        placeholder="WRITE YOUR MESSAGE HERE..." 
                        className="w-full bg-[#F8FAFC] dark:bg-slate-800 border-4 border-slate-900 dark:border-white p-6 rounded-3xl font-bold italic outline-none focus:shadow-[6px_6px_0px_0px_#0B8ED9] transition-all"
                      ></textarea>
                    </div>
                    <button 
                      type="submit"
                      disabled={loading}
                      className="w-full bg-[#0B8ED9] text-white py-6 rounded-3xl font-black uppercase italic text-xl border-4 border-slate-900 dark:border-white shadow-[8px_8px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex items-center justify-center gap-4 group disabled:opacity-50"
                    >
                      {loading ? "SENDING..." : "Send Message"} <FaPaperPlane className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* Info Cards Grid */}
            <div className="flex flex-col gap-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ContactInfoCard icon={<FaPhoneAlt />} title="Call Us" detail="+20 100 000 000" />
                <ContactInfoCard icon={<FaEnvelope />} title="Email Us" detail="hello@healix.ai" />
                <ContactInfoCard 
                  icon={<FaMapMarkerAlt />} 
                  title="Location" 
                  detail="6th October University, Giza" 
                  isLink 
                  link="https://maps.app.goo.gl/YourLink" 
                />
                <ContactInfoCard icon={<FaClock />} title="Hours" detail="24/7 Availability" />
              </div>

              {/* Map Placeholder Card */}
              <a 
                href="https://maps.app.goo.gl/YourLink" 
                target="_blank" 
                rel="noreferrer"
                className="flex-grow bg-slate-900 rounded-[3.5rem] border-4 border-slate-900 dark:border-white relative overflow-hidden group shadow-[15px_15px_0px_0px_#0B8ED9] min-h-[250px] cursor-pointer"
              >
                <div className="absolute inset-0 bg-[#0B8ED9]/20 group-hover:bg-transparent transition-colors duration-700"></div>
                <div className="absolute inset-0 flex items-center justify-center text-center">
                    <div>
                        <FaMapMarkerAlt className="text-white text-6xl mb-4 animate-bounce mx-auto" />
                        <p className="text-white font-black uppercase italic tracking-widest">Visit us @ O6U Campus</p>
                        <p className="text-[#0B8ED9] text-xs font-bold uppercase mt-2">Open In Google Maps</p>
                    </div>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer (Simplified for brevity) */}
      <footer className="bg-white dark:bg-slate-900 border-t-8 border-slate-900 dark:border-white py-12 text-center">
        <p className="font-black uppercase italic text-xs tracking-widest opacity-40">
          © 2026 HEALIX MEDICAL SYSTEMS | O6U TEAM
        </p>
      </footer>
    </div>
  );
}

// --- Internal Helper Components ---

function NavBtn({ label, active, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`font-black uppercase italic text-sm tracking-tighter transition-all relative group ${active ? 'text-[#0B8ED9]' : 'text-slate-900 dark:text-white hover:text-[#0B8ED9]'}`}
    >
      {label}
      <span className={`absolute -bottom-1 left-0 h-1.5 bg-[#0B8ED9] rounded-full transition-all ${active ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
    </button>
  );
}

function ContactInfoCard({ icon, title, detail, isLink, link }) {
  const content = (
    <div className="bg-white dark:bg-slate-900 border-4 border-slate-900 dark:border-white p-8 rounded-[2.5rem] shadow-[8px_8px_0px_0px_#0B8ED9] hover:-translate-y-2 transition-all h-full">
      <div className="text-[#0B8ED9] text-3xl mb-4">{icon}</div>
      <h3 className="font-black uppercase italic text-[10px] mb-1 opacity-50">{title}</h3>
      <p className="font-bold text-sm leading-tight">{detail}</p>
    </div>
  );
  return isLink ? <a href={link} target="_blank" rel="noreferrer" className="block h-full">{content}</a> : content;
}

function InputField({ label, placeholder, name, type = "text", required }) {
  return (
    <div className="space-y-3">
      <label className="text-[10px] font-black uppercase tracking-widest ml-2 opacity-60">{label}</label>
      <input 
        name={name} 
        type={type} 
        required={required} 
        placeholder={placeholder} 
        className="w-full bg-[#F8FAFC] dark:bg-slate-800 border-4 border-slate-900 dark:border-white p-6 rounded-3xl font-bold italic outline-none focus:shadow-[6px_6px_0px_0px_#0B8ED9] transition-all" 
      />
    </div>
  );
}