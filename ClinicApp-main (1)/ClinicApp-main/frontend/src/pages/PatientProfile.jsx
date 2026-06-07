import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaArrowLeft, FaUserEdit, FaIdCard, FaHistory, 
  FaTint, FaFlask, FaFileMedicalAlt, FaSignOutAlt, FaCamera, FaSave, FaTimes, 
  FaCalendarAlt, FaPlus, FaStethoscope, FaSearch, FaWeight, FaArrowsAltV
} from 'react-icons/fa';
import { authService } from "../services/api";

export default function PatientProfile() {
  const navigate = useNavigate();
  
  // Doctors Mock Data
  const availableDoctors = [
    { name: "Dr. Ahmed Mansour", specialty: "Internal Medicine" },
    { name: "Dr. Sarah Khaled", specialty: "Gastroenterology" },
    { name: "Dr. Mohamed El-Sayed", specialty: "Nephrology" },
    { name: "Dr. Laila Hassan", specialty: "Endocrinology" },
    { name: "Dr. Omar Gamal", specialty: "Rheumatology" }
  ];

  const [userData, setUserData] = useState({
      username: "Patient User",
      email: "",
      bloodType: "B+",
      allergies: "None",
      insuranceId: "HLX-7721-B",
      weight: "75",
      height: "180",
      profileImg: null,
      phone: ""
  });

  const [medicalRecords, setMedicalRecords] = useState(() => {
    const saved = localStorage.getItem("patient_medical_records");
    return saved ? JSON.parse(saved) : { history: [], labs: [], prescriptions: [] };
  });

  const [activeModal, setActiveModal] = useState(null);
  const [tempData, setTempData] = useState(userData);
  const [newItem, setNewItem] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('token');
      if (!token) { navigate('/login'); return; }
      setLoading(true);
      try {
        const profile = await authService.getProfile();
        setUserData(prev => ({
          ...prev,
          username: profile.userName || prev.username,
          email: profile.email || prev.email,
          insuranceId: profile.patientId || prev.insuranceId
        }));
      } catch (err) {
        console.error("Profile Fetch Error:", err);
      } finally { setLoading(false); }
    };
    fetchProfile();
  }, [navigate]);

  useEffect(() => {
    localStorage.setItem("patient_medical_records", JSON.stringify(medicalRecords));
  }, [medicalRecords]);

  const handleAddItem = (category) => {
    const id = Date.now();
    const entry = { 
      id, 
      ...newItem, 
      date: new Date().toLocaleDateString() 
    };

    setMedicalRecords(prev => ({
      ...prev,
      [category]: [entry, ...prev[category]]
    }));
    setNewItem({});
    setActiveModal(null);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setUserData(prev => ({ ...prev, profileImg: reader.result }));
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 p-6 md:p-12 font-sans selection:bg-[#0B8ED9] selection:text-white transition-all">
      
      {/* --- Global Neo-Brutal Modal System --- */}
      {activeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white border-4 border-slate-900 p-8 rounded-[2.5rem] w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-[20px_20px_0px_0px_#0B8ED9] animate-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-8 border-b-4 border-slate-100 pb-4">
              <h2 className="text-3xl font-black italic uppercase tracking-tighter">
                {activeModal} <span className="text-[#0B8ED9]">Matrix</span>
              </h2>
              <button onClick={() => {setActiveModal(null); setNewItem({});}} className="p-2 hover:bg-red-50 text-red-500 rounded-xl transition-all border-2 border-transparent hover:border-red-500">
                <FaTimes size={24} />
              </button>
            </div>

            <div className="space-y-6">
              {/* EDIT VITALS */}
              {activeModal === 'Edit Vitals' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <ModalInput label="Full Name" value={tempData.username} onChange={(v)=>setTempData({...tempData, username: v})} />
                  <ModalInput label="Blood Type" value={tempData.bloodType} onChange={(v)=>setTempData({...tempData, bloodType: v})} />
                  <ModalInput label="Weight (KG)" value={tempData.weight} onChange={(v)=>setTempData({...tempData, weight: v})} />
                  <ModalInput label="Height (CM)" value={tempData.height} onChange={(v)=>setTempData({...tempData, height: v})} />
                  <button onClick={()=>{setUserData(tempData); setActiveModal(null)}} className="md:col-span-2 brutal-btn bg-black text-white w-full py-5 text-lg">UPDATE_HEALTH_CORE</button>
                </div>
              )}

              {/* BOOKING LOGS */}
              {activeModal === 'Booking' && (
                <div className="space-y-6">
                  <div className="p-6 bg-blue-50 border-4 border-[#0B8ED9] border-dashed rounded-3xl">
                    <p className="text-[10px] font-black uppercase mb-4 text-[#0B8ED9]">New Session Entry</p>
                    <div className="space-y-3">
                      <select className="w-full p-4 border-4 border-slate-900 rounded-2xl font-bold bg-white" onChange={(e)=>setNewItem({...newItem, doctor: e.target.value, status: 'Scheduled'})}>
                        <option value="">Select Practitioner</option>
                        {availableDoctors.map(d => <option key={d.name} value={d.name}>{d.name} - {d.specialty}</option>)}
                      </select>
                      <button onClick={()=>handleAddItem('history')} className="w-full brutal-btn bg-[#0B8ED9] text-white py-4 uppercase">Lock Appointment</button>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {medicalRecords.history.map(item => (
                      <div key={item.id} className="p-4 border-4 border-slate-900 rounded-2xl flex justify-between items-center bg-white shadow-[4px_4px_0px_0px_#0F172A]">
                        <div>
                          <p className="font-black italic text-slate-900">{item.doctor}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">{item.date}</p>
                        </div>
                        <span className="bg-green-100 text-green-700 text-[9px] font-black px-3 py-1 rounded-full border-2 border-green-700 uppercase">{item.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* LABS */}
              {activeModal === 'Laboratory' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <ModalInput label="Test Name" placeholder="e.g. CBC, Glucose" onChange={(v)=>setNewItem({...newItem, name: v})} />
                    <ModalInput label="Result Value" placeholder="e.g. 110 mg/dL" onChange={(v)=>setNewItem({...newItem, result: v})} />
                    <button onClick={()=>handleAddItem('labs')} className="md:col-span-2 brutal-btn bg-slate-900 text-white py-4 uppercase">Store Analysis</button>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {medicalRecords.labs.map(lab => (
                      <div key={lab.id} className="p-5 border-4 border-slate-900 rounded-2xl bg-white flex justify-between items-center">
                        <div>
                          <p className="font-black uppercase text-sm">{lab.name}</p>
                          <p className="text-blue-600 font-bold italic">{lab.result}</p>
                        </div>
                        <FaFlask className="text-slate-300 text-2xl" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* PRESCRIPTIONS */}
              {activeModal === 'Treatments' && (
                <div className="space-y-6">
                  <div className="p-6 bg-red-50 border-4 border-red-500 rounded-3xl space-y-3">
                    <ModalInput label="Medication" onChange={(v)=>setNewItem({...newItem, med: v})} />
                    <div className="grid grid-cols-2 gap-3">
                      <ModalInput label="Dosage" onChange={(v)=>setNewItem({...newItem, dose: v})} />
                      <ModalInput label="Duration" onChange={(v)=>setNewItem({...newItem, duration: v})} />
                    </div>
                    <button onClick={()=>handleAddItem('prescriptions')} className="w-full brutal-btn bg-red-500 text-white py-4 uppercase">Add to Plan</button>
                  </div>
                  {medicalRecords.prescriptions.map(p => (
                    <div key={p.id} className="p-5 border-4 border-slate-900 rounded-2xl bg-white border-l-[12px] border-l-red-500">
                      <p className="font-black text-lg italic uppercase">{p.med}</p>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{p.dose} — {p.duration}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- Top Utility Bar --- */}
      <div className="max-w-7xl mx-auto flex justify-between items-center mb-12">
        <button onClick={() => navigate(-1)} className="group brutal-btn bg-white px-6 py-2 text-[10px] flex items-center gap-2">
          <FaArrowLeft /> RETURN_TO_CORE
        </button>
        <button onClick={() => { localStorage.clear(); navigate('/login'); }} className="brutal-btn bg-red-500 text-white px-6 py-2 text-[10px]">
          TERMINATE_SESSION
        </button>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Profile Header */}
        <header className="mb-16 flex flex-col md:flex-row items-center md:items-end justify-between gap-10">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
              <span className="h-1 w-12 bg-[#0B8ED9]"></span>
              <span className="text-[#0B8ED9] font-black text-[10px] uppercase tracking-[0.5em]">System_Node: Patient_v3</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter text-slate-900 uppercase leading-[0.85]">
              {userData.username.split(' ')[0]} <br/>
              <span className="text-[#0B8ED9]">DASHBOARD.</span>
            </h1>
          </div>

          <div className="relative group">
            <div className="w-40 h-40 md:w-56 md:h-56 bg-white border-8 border-slate-900 rounded-[3.5rem] overflow-hidden shadow-[15px_15px_0px_0px_#0B8ED9] transition-transform hover:-rotate-2">
              {userData.profileImg ? 
                <img src={userData.profileImg} className="w-full h-full object-cover" alt="Profile" /> : 
                <div className="w-full h-full flex items-center justify-center text-slate-200 bg-slate-50"><FaUserEdit size={60} /></div>
              }
            </div>
            <label className="absolute -bottom-4 -right-4 bg-black text-white p-4 rounded-2xl border-4 border-white cursor-pointer hover:scale-110 transition-transform shadow-lg">
              <FaCamera />
              <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
            </label>
          </div>
        </header>

        {/* Info Grid */}
        <div className="grid grid-cols-12 gap-8">
          
          {/* Identity Section */}
          <div className="col-span-12 lg:col-span-7 space-y-8">
            <div className="bg-white border-8 border-slate-900 p-10 rounded-[4rem] shadow-[25px_25px_0px_0px_#0B8ED9] relative overflow-hidden group">
               <div className="absolute top-[-40px] right-[-40px] text-[15rem] text-slate-50 font-black italic -z-0 opacity-80 group-hover:text-blue-50 transition-colors select-none">ID</div>
               
               <div className="relative z-10">
                 <div className="flex justify-between items-center mb-12">
                   <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center text-white text-4xl shadow-xl border-4 border-blue-500"><FaIdCard /></div>
                   <div className="text-right">
                     <p className="text-[10px] font-black text-[#0B8ED9] uppercase tracking-widest">SECURE_PATIENT_UID</p>
                     <p className="font-mono font-black text-2xl uppercase tracking-tighter text-slate-900">{userData.insuranceId}</p>
                   </div>
                 </div>

                 <div className="grid grid-cols-2 gap-y-10 gap-x-4">
                   <DataBlock label="Subject Name" value={userData.username} />
                   <DataBlock label="Blood Group" value={userData.bloodType} color="text-red-600" icon={<FaTint />} />
                   <DataBlock label="Known Allergies" value={userData.allergies} />
                   <DataBlock label="Access Level" value="VERIFIED_USER" color="text-green-600" />
                 </div>
               </div>
            </div>

            {/* Vital Stats */}
            <div className="grid grid-cols-3 gap-6">
              <NeoStat label="WEIGHT" value={userData.weight} unit="KG" icon={<FaWeight className="text-blue-500"/>} />
              <NeoStat label="HEIGHT" value={userData.height} unit="CM" icon={<FaArrowsAltV className="text-blue-500"/>} />
              <NeoStat label="BMI_INDEX" value={(userData.weight / ((userData.height/100)**2)).toFixed(1)} unit="IDX" />
            </div>
          </div>

          {/* Action Sidebar */}
          <div className="col-span-12 lg:col-span-5 space-y-4">
            <p className="text-[10px] font-black uppercase tracking-[0.6em] text-slate-400 ml-4 mb-4 underline decoration-[#0B8ED9] decoration-4 underline-offset-8">Command_Center</p>
            <ActionBtn onClick={()=>setActiveModal('Edit Vitals')} icon={<FaUserEdit />} title="Edit Profile" sub="Update physical metrics" />
            <ActionBtn onClick={()=>setActiveModal('Booking')} icon={<FaStethoscope />} title="Clinical Visits" sub="Log new appointments" color="blue" />
            <ActionBtn onClick={()=>setActiveModal('Laboratory')} icon={<FaFlask />} title="Lab Matrix" sub="Manage test results" />
            <ActionBtn onClick={()=>setActiveModal('Treatments')} icon={<FaFileMedicalAlt />} title="Treatments" sub="Active medications" />
          </div>

        </div>
      </div>

      {/* Global CSS for the Brutalist Look */}
      <style dangerouslySetInnerHTML={{ __html: `
        .brutal-btn {
          border: 4px solid #0F172A;
          font-weight: 900;
          font-style: italic;
          border-radius: 1.25rem;
          box-shadow: 4px 4px 0px 0px #0F172A;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        .brutal-btn:hover {
          box-shadow: 0px 0px 0px 0px #0F172A;
          transform: translate(2px, 2px);
        }
        .brutal-btn:active {
          scale: 0.95;
        }
        input::placeholder {
          color: #CBD5E1;
          font-style: normal;
          font-weight: 500;
        }
      `}} />
    </div>
  );
}

// --- Internal Helper Components ---

function DataBlock({ label, value, color, icon }) {
  return (
    <div className="space-y-1">
      <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-1">
        {icon && <span className="text-[#0B8ED9]">{icon}</span>} {label}
      </p>
      <p className={`text-xl font-black uppercase italic tracking-tighter ${color || 'text-slate-900'}`}>{value}</p>
    </div>
  );
}

function NeoStat({ label, value, unit, icon }) {
  return (
    <div className="bg-white border-4 border-slate-900 p-6 rounded-[2.5rem] shadow-[8px_8px_0px_0px_#0F172A] text-center group hover:bg-[#0B8ED9] transition-all duration-300 cursor-default">
      <div className="flex justify-center mb-2 group-hover:text-white transition-colors">
        {icon ? icon : <div className="h-4 w-4 bg-slate-100 rounded-full group-hover:bg-blue-400"></div>}
      </div>
      <p className="text-[9px] font-black uppercase text-slate-400 group-hover:text-white/80 mb-1">{label}</p>
      <p className="text-3xl font-black italic group-hover:text-white transition-colors tracking-tighter">
        {value}<span className="text-[10px] ml-1 opacity-40 uppercase not-italic">{unit}</span>
      </p>
    </div>
  );
}

function ActionBtn({ icon, title, sub, color, onClick }) {
  const isBlue = color === 'blue';
  return (
    <button onClick={onClick} className={`w-full p-6 rounded-[2.5rem] border-4 border-slate-900 flex items-center justify-between transition-all hover:shadow-[10px_10px_0px_0px_#0B8ED9] hover:-translate-y-1 group ${isBlue ? 'bg-[#0B8ED9] text-white shadow-[6px_6px_0px_0px_#0F172A]' : 'bg-white text-slate-900 shadow-[6px_6px_0px_0px_#0F172A]'}`}>
      <div className="flex items-center gap-5">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl border-4 border-slate-900 ${isBlue ? 'bg-white text-[#0B8ED9]' : 'bg-slate-50 text-[#0B8ED9]'}`}>{icon}</div>
        <div className="text-left">
          <p className="font-black uppercase italic text-lg leading-none mb-1 tracking-tight">{title}</p>
          <p className={`text-[10px] font-bold uppercase tracking-widest ${isBlue ? 'text-white/70' : 'text-slate-400'}`}>{sub}</p>
        </div>
      </div>
      <FaPlus className={`transition-transform group-hover:rotate-90 ${isBlue ? 'text-white' : 'text-[#0B8ED9]'}`} />
    </button>
  );
}

function ModalInput({ label, value, onChange, placeholder }) {
  return (
    <div className="space-y-1 w-full">
      <label className="text-[10px] font-black uppercase tracking-widest text-[#0B8ED9] ml-2 leading-none">{label}</label>
      <input 
        type="text" 
        value={value} 
        placeholder={placeholder}
        onChange={(e)=>onChange(e.target.value)} 
        className="w-full p-4 border-4 border-slate-900 rounded-2xl font-black italic text-slate-900 focus:bg-blue-50 focus:border-[#0B8ED9] transition-all outline-none shadow-[4px_4px_0px_0px_#0F172A]" 
      />
    </div>
  );
}