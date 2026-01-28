import axios from "axios";

const API = "http://localhost:5000/api/salary-structure";
const token = () => ({ Authorization: `Bearer ${localStorage.getItem("token")}` });

// Fetch salary templates
export const getSalaryTemplates = () =>
  axios.get(`${API}/template`, { headers: token() });

// Assign template
export const assignSalaryTemplate = (profileId, templateId) =>
  axios.post(`${API}/assign`, { profileId, templateId }, { headers: token() });

export const previewSalaryByProfile = (profileId) =>
  axios.get(`${API}/calculate/${profileId}`, { headers: token() });
