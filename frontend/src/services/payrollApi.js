import axios from "axios";

const API_URL = "http://localhost:5000/api/payroll-profile";

// Helper for Authorization Header
const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

/* =========================================================
   ✔ CREATE Payroll Profile
   ========================================================= */
export const createPayrollProfile = (data) => {
  return axios.post(API_URL, data, authHeader());
};

/* =========================================================
   ✔ GET ALL Payroll Profiles (List Page)
   ========================================================= */
export const getPayrollProfiles = () => {
  return axios.get(API_URL, authHeader());
};

/* =========================================================
   ✔ GET Single Payroll Profile (View Page)
   ========================================================= */
export const getPayrollProfile = (employeeId) => {
  return axios.get(`${API_URL}/${employeeId}`, authHeader());
};

/* =========================================================
   ✔ UPDATE Payroll Profile (Edit Page)
   ========================================================= */
export const updatePayrollProfile = (employeeId, data) => {
  return axios.put(`${API_URL}/${employeeId}`, data, authHeader());
};

/* =========================================================
   ✔ DELETE Payroll Profile
   ========================================================= */
export const deletePayrollProfile = (employeeId) => {
  return axios.delete(`${API_URL}/${employeeId}`, authHeader());
};

export const assignSalaryTemplate = (employeeId, templateId) => {
  return axios.put(
    `http://localhost:5000/api/payroll-profile/assign-template/${employeeId}`,
    { templateId },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
};
