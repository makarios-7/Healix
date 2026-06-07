import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { appointmentService, authService } from "../services/api";

const AppointmentContext = createContext();

export function AppointmentProvider({ children }) {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);

  const refreshAppointments = useCallback(async () => {
    setLoading(true);
    try {
      const profile = await authService.getProfile();
      const pId = profile?.patientId || profile?.id || 3;

      if (pId) {
        const data = await appointmentService.getPatientAppointments(pId);
        const mapped = data.map(app => {
          const appDate = new Date(app.appointmentDate || app.scheduleDate);
          return {
            id: app.id,
            doctorName: app.doctorName || `Dr. ${app.doctorFirstName} ${app.doctorLastName}`,
            doctorImg: app.doctorImageUrl || `https://i.pravatar.cc/150?u=${app.doctorId}`,
            spec: app.doctorSpecialization || app.specialization || "General Medicine",
            // فورمات موحد يعرض: May 14, 2026 أو 14 May, 2026 بشكل شيك جداً
            date: appDate.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
            time: appDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            status: app.status
          };
        });
        setAppointments(mapped);
      }
    } catch {
      console.log("Fetch failed");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) refreshAppointments();
  }, [refreshAppointments]);

  // دالة الحجز الديناميكية المصلحة بالكامل لتقرأ المواعيد المختارة
  const addAppointment = async (data) => {
    // تنسيق التاريخ والوقت اللي جايين من صفحة الـ Schedule مباشرة
    // لو باعت الـ date كـ ستايل input date (YYYY-MM-DD)، بنحوله لشكل نصي شيك
    const chosenDate = data.date 
      ? new Date(data.date).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
      : new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

    // قراءة الوقت المختار أو وضع القيمة الافتراضية الممررة
    const chosenTime = data.time || "09:00 AM";

    const newLocalApp = {
      id: Date.now(),
      doctorName: data.doctorName,
      doctorImg: data.doctorImg,
      spec: data.spec,
      date: chosenDate, // التاريخ الديناميكي المختار
      time: chosenTime, // الوقت الديناميكي المختار
      status: "Scheduled"
    };

    // تحديث الـ State فوراً عشان تسمع في الـ Home في نفس اللحظة
    setAppointments(prev => [newLocalApp, ...prev]);

    try {
      await appointmentService.create(data);
    } catch {
      console.log("Server error, but UI updated locally");
    }
  };

  return (
    <AppointmentContext.Provider value={{ appointments, addAppointment, refreshAppointments, loading }}>
      {children}
    </AppointmentContext.Provider>
  );
}

export function useAppointments() {
  const context = useContext(AppointmentContext);
  if (!context) return {};
  return context;
}