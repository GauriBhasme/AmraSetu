/* eslint-disable react-hooks/set-state-in-effect */
import { useCallback, useEffect, useState } from "react";
import {
  getDepartmentOffices,
  getOfficeById,
  getOfficeDepartments,
  getOffices,
  searchOffices,
} from "../services/officeApi";
import { fallbackDepartments, fallbackOffices } from "../constants/officeFallbackData";

const paginateFallback = (items, page = 1, limit = 9) => {
  const currentPage = Number(page) || 1;
  const pageSize = Number(limit) || 9;
  const start = (currentPage - 1) * pageSize;
  const totalPages = Math.max(Math.ceil(items.length / pageSize), 1);

  return {
    data: items.slice(start, start + pageSize),
    pagination: {
      page: currentPage,
      limit: pageSize,
      total: items.length,
      totalPages,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1,
    },
  };
};

const filterFallbackOffices = ({ mode, departmentId, params }) => {
  const term = (params.search || params.name || "").toLowerCase();
  let items = fallbackOffices.filter((office) => {
    const matchesDepartment =
      mode === "department"
        ? office.department_id === departmentId
        : !params.department || office.department_id === params.department;
    const matchesCity = !params.city || office.city.toLowerCase().includes(params.city.toLowerCase());
    const matchesState = !params.state || office.state.toLowerCase().includes(params.state.toLowerCase());
    const matchesPincode = !params.pincode || office.pincode === params.pincode;
    const matchesSearch =
      !term ||
      [office.name, office.address, office.city, office.state, office.pincode, office.department?.name]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(term));

    return matchesDepartment && matchesCity && matchesState && matchesPincode && matchesSearch;
  });

  if (params.sort === "alphabetical") {
    items = [...items].sort((a, b) => a.name.localeCompare(b.name));
  } else {
    items = [...items].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  }

  return paginateFallback(items, params.page, params.limit);
};

export const useOffices = ({ mode = "list", departmentId = "", params = {} } = {}) => {
  const [offices, setOffices] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadOffices = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response =
        mode === "department"
          ? await getDepartmentOffices(departmentId, params)
          : mode === "search"
            ? await searchOffices(params)
            : await getOffices(params);

      setOffices(response.data || []);
      setPagination(response.pagination || null);
    } catch {
      const fallback = filterFallbackOffices({ mode, departmentId, params });
      setOffices(fallback.data);
      setPagination(fallback.pagination);
      setError("");
    } finally {
      setLoading(false);
    }
  }, [departmentId, mode, params]);

  useEffect(() => {
    loadOffices();
  }, [loadOffices]);

  return { offices, pagination, loading, error, reload: loadOffices };
};

export const useOfficeDetails = (id) => {
  const [office, setOffice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadOffice = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await getOfficeById(id);
        setOffice(response.data);
      } catch (apiError) {
        const fallbackOffice = fallbackOffices.find((item) => item.id === id);
        if (fallbackOffice) {
          setOffice(fallbackOffice);
          setError("");
        } else {
          setError(apiError.response?.data?.message || apiError.message || "Unable to load office details");
        }
      } finally {
        setLoading(false);
      }
    };

    if (id) loadOffice();
  }, [id]);

  return { office, loading, error };
};

export const useOfficeDepartments = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDepartments = async () => {
      try {
        const response = await getOfficeDepartments();
        setDepartments(response.data || []);
      } catch {
        setDepartments(fallbackDepartments);
        setError("");
      } finally {
        setLoading(false);
      }
    };

    loadDepartments();
  }, []);

  return { departments, loading, error };
};
