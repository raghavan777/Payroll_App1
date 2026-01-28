import axios from "axios";

const API = "http://localhost:5000/api/salary-structure";

const auth = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const createTemplate = (data) =>
  axios.post(`${API}/template`, data, auth());

export const getTemplates = () =>
  axios.get(`${API}/template`, auth());

export const updateTemplate = (id, data) =>
  axios.put(`${API}/template/${id}`, data, auth());

export const deleteTemplate = (id) =>
  axios.delete(`${API}/template/${id}`, auth());
