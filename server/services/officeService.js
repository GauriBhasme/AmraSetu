import { supabaseAdmin } from "../config/supabase.js";

const OFFICE_SELECT = `
  *,
  departments (
    id,
    name,
    description,
    contact_email,
    contact_phone,
    website
  )
`;

const SORTS = {
  latest: { column: "created_at", ascending: false },
  alphabetical: { column: "name", ascending: true },
};

const toNumber = (value) => {
  if (value === undefined || value === null || value === "") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
};

const buildListQuery = ({
  page = 1,
  limit = 12,
  search = "",
  department,
  city,
  state,
  pincode,
  name,
  sort = "latest",
} = {}) => {
  const offset = (page - 1) * limit;
  const sortConfig = SORTS[sort] || SORTS.latest;

  let query = supabaseAdmin
    .from("offices")
    .select(OFFICE_SELECT, { count: "exact" })
    .order(sortConfig.column, { ascending: sortConfig.ascending })
    .range(offset, offset + limit - 1);

  if (department) query = query.eq("department_id", department);
  if (city) query = query.ilike("city", `%${city}%`);
  if (state) query = query.ilike("state", `%${state}%`);
  if (pincode) query = query.eq("pincode", pincode);
  if (name) query = query.ilike("name", `%${name}%`);

  if (search) {
    query = query.or(
      `name.ilike.%${search}%,address.ilike.%${search}%,city.ilike.%${search}%,state.ilike.%${search}%,pincode.ilike.%${search}%`
    );
  }

  return query;
};

const createPagination = ({ page, limit, count }) => {
  const total = count || 0;
  const totalPages = Math.max(Math.ceil(total / limit), 1);

  return {
    page,
    limit,
    total,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
};

const formatOffice = (office) => ({
  ...office,
  department: office.departments || null,
  departments: undefined,
});

export const listOffices = async (params = {}) => {
  const page = Number(params.page) || 1;
  const limit = Math.min(Number(params.limit) || 12, 50);

  const { data, error, count } = await buildListQuery({
    ...params,
    page,
    limit,
  });

  if (error) throw error;

  return {
    data: (data || []).map(formatOffice),
    pagination: createPagination({ page, limit, count }),
  };
};

export const getOfficeById = async (id) => {
  const { data, error } = await supabaseAdmin
    .from("offices")
    .select(OFFICE_SELECT)
    .eq("id", id)
    .single();

  if (error) throw error;
  return formatOffice(data);
};

export const listOfficesByDepartment = async (departmentId, params = {}) => {
  return listOffices({ ...params, department: departmentId });
};

export const searchOffices = async (params = {}) => {
  return listOffices(params);
};

export const getNearbyOffices = async ({ latitude, longitude, radiusKm = 25, limit = 12 }) => {
  const lat = toNumber(latitude);
  const lon = toNumber(longitude);
  const radius = toNumber(radiusKm) || 25;

  const { data, error } = await supabaseAdmin
    .from("offices")
    .select(OFFICE_SELECT)
    .not("latitude", "is", null)
    .not("longitude", "is", null)
    .limit(Math.min(Number(limit) || 12, 50));

  if (error) throw error;

  const offices = (data || [])
    .map(formatOffice)
    .map((office) => ({
      ...office,
      distance_km: calculateDistanceKm(lat, lon, Number(office.latitude), Number(office.longitude)),
    }))
    .filter((office) => office.distance_km <= radius)
    .sort((a, b) => a.distance_km - b.distance_km);

  return {
    data: offices,
    pagination: {
      page: 1,
      limit: offices.length,
      total: offices.length,
      totalPages: 1,
      hasNextPage: false,
      hasPreviousPage: false,
    },
  };
};

const calculateDistanceKm = (lat1, lon1, lat2, lon2) => {
  const earthRadiusKm = 6371;
  const toRadians = (degrees) => (degrees * Math.PI) / 180;
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  return Number((earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(2));
};

export const listDepartments = async () => {
  const { data, error } = await supabaseAdmin
    .from("departments")
    .select("id,name,description,contact_email,contact_phone,website")
    .order("name", { ascending: true });

  if (error) throw error;
  return data || [];
};
