import axios from "axios";

const API_BASE_URL = 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// إضافة التوكن للطلبات تلقائياً
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authService = {
  register: async (payload) => (await api.post('/Accounts/patients/register', payload)).data,
  login: async (email, password) => {
    const res = await api.post('/Accounts/login', { userNameOrEmail: email, password });
    if (res.data.token) localStorage.setItem('token', res.data.token);
    return res.data;
  },
  getProfile: async () => (await api.get('/Accounts/profile')).data
};

export const doctorService = {
  getAll: async () => (await api.get('/Doctors')).data,
  getById: async (id) => (await api.get(`/Doctors/${id}`)).data
};

export const appointmentService = {
  // التعديل هنا: نمرر الـ patientId كـ Params للسيرفر
  getPatientAppointments: async (patientId) => {
    const response = await api.get('/Appointments/my-appointments', {
      params: { patientId: patientId }
    });
    return response.data;
  },
  create: async (data) => (await api.post('/Appointments', data)).data,
  cancel: async (id) => (await api.delete(`/Appointments/${id}`)).data
};

export const aiService = {
  predict: async (disease, data) => (await api.post('/Diagnosis/predict', { disease, data })).data
};

export default api;