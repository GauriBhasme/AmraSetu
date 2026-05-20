import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const officeClient = axios.create({
  baseURL: `${API_BASE_URL}/offices`,
  timeout: 15000,
});

const unwrap = (response) => response.data;

export const getOffices = async (params = {}) => unwrap(await officeClient.get("/", { params }));
export const getOfficeById = async (id) => unwrap(await officeClient.get(`/${id}`));
export const getDepartmentOffices = async (departmentId, params = {}) =>
  unwrap(await officeClient.get(`/department/${departmentId}`, { params }));
export const searchOffices = async (params = {}) => unwrap(await officeClient.get("/search", { params }));
export const getNearbyOffices = async (params = {}) => unwrap(await officeClient.get("/nearby", { params }));
export const getOfficeDepartments = async () => unwrap(await officeClient.get("/departments"));

export default {
  getOffices,
  getOfficeById,
  getDepartmentOffices,
  searchOffices,
  getNearbyOffices,
  getOfficeDepartments,
};
