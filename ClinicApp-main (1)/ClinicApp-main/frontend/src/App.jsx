import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AppointmentProvider } from "./context/AppointmentContext";

// --- Imports Pages ---
import LandingPage from "./pages/LandingPage";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import RoleSelection from "./pages/RoleSelection";
import SignUp from "./pages/SignUp";
import DoctorSignUp from "./pages/DoctorSignUp";
import Home from "./pages/Home";
import DoctorHome from "./pages/DoctorHome"; 
import DoctorProfile from "./pages/DoctorProfile"; 
import PatientProfile from "./pages/PatientProfile";
import Settings from "./pages/Settings";
import NewAnalysis from "./pages/NewAnalysis";
import BookAppointment from "./pages/BookAppointment";
import Schedule from "./pages/Schedule";
import AiChat from "./pages/AiChat"; 
import HeartDiseaseAI from "./pages/HeartDiseaseAI"; 
import DiabetesHealth from "./pages/DiabetesHealth"; 
import KidneyDisease from "./pages/KidneyDisease"; 
import History from "./pages/History"; 
import DriveAI from "./pages/DriveAI"; 
import DoctorRecords from "./pages/DoctorRecords"; 
import DoctorSchedule from "./pages/DoctorSchedule";

/**
 * 1. Protected Route Component (المعدل لدعم الأدوار الوهمية للتطوير)
 * وظيفته التحقق من الـ Token والـ Role لمنع التداخل بين الطبيب والمريض
 */
const ProtectedRoute = ({ children, allowedRole }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("selectedRole"); // 'doctor' أو 'patient'

  // 1. لو مفيش توكن خالص، رجعه للـ login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // 2. لو المسار مخصص لدور معين واليوزر الحالي دوره مختلف، وجهه لصفحته الصحيحة
  if (allowedRole && userRole !== allowedRole) {
    return userRole === "doctor" 
      ? <Navigate to="/doctor-home" replace /> 
      : <Navigate to="/home" replace />;
  }

  return children;
};

export default function App() {
  
  // --- إدارة الثيم (Dark/Light Mode) عند تشغيل التطبيق ---
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    const finalTheme = savedTheme || (systemPrefersDark ? "dark" : "light");
    
    if (finalTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    
    if (!savedTheme) {
      localStorage.setItem("theme", finalTheme);
    }
  }, []);

  return (
    <AppointmentProvider>
      <Router>
        <Routes>
          {/* --- المسارات العامة (Public Routes) --- */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/select-role" element={<RoleSelection />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/doctor-signup" element={<DoctorSignUp />} />
          <Route path="/ai-chat" element={<AiChat />} />
          <Route path="/ai-chat/heart" element={<HeartDiseaseAI />} />
          <Route path="/ai-chat/diabetes" element={<DiabetesHealth />} />
          <Route path="/ai-chat/kidney" element={<KidneyDisease />} />
          
          {/* --- مسارات المريض المحمية (allowedRole="patient") --- */}
          <Route path="/home" element={
            <ProtectedRoute allowedRole="patient">
              <Home />
            </ProtectedRoute>
          } />
          <Route path="/drive-ai" element={
            <ProtectedRoute allowedRole="patient">
              <DriveAI />
            </ProtectedRoute>
          } />
          <Route path="/patient-profile" element={
            <ProtectedRoute allowedRole="patient">
              <PatientProfile />
            </ProtectedRoute>
          } />
          <Route path="/new-analysis" element={
            <ProtectedRoute allowedRole="patient">
              <NewAnalysis />
            </ProtectedRoute>
          } />
          <Route path="/book-appointment" element={
            <ProtectedRoute allowedRole="patient">
              <BookAppointment />
            </ProtectedRoute>
          } />
          <Route path="/schedule" element={
            <ProtectedRoute allowedRole="patient">
              <Schedule />
            </ProtectedRoute>
          } />
          <Route path="/history" element={
            <ProtectedRoute allowedRole="patient">
              <History />
            </ProtectedRoute>
          } />

          {/* --- مسارات الدكتور المحمية (allowedRole="doctor") --- */}
          <Route path="/doctor-home" element={
            <ProtectedRoute allowedRole="doctor">
              <DoctorHome />
            </ProtectedRoute>
          } />
          <Route path="/doctor-records" element={
            <ProtectedRoute allowedRole="doctor">
              <DoctorRecords />
            </ProtectedRoute>
          } />
          <Route path="/doctor-profile" element={
            <ProtectedRoute allowedRole="doctor">
              <DoctorProfile />
            </ProtectedRoute>
          } />
          <Route path="/doctor-schedule" element={
            <ProtectedRoute allowedRole="doctor">
              <DoctorSchedule />
            </ProtectedRoute>
          } />

          {/* مسار الإعدادات العام للمسجلين فقط أياً كان دورهم */}
          <Route path="/settings" element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          } />

          {/* مسار احتياطي في حال كتابة لينك غلط */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AppointmentProvider>
  );
}