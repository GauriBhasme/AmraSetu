export const formatOfficeAddress = (office) => {
  const cityLine = [office.city, office.state, office.pincode].filter(Boolean).join(", ");
  return [office.address, cityLine].filter(Boolean).join(", ");
};

export const formatOfficeTimings = (office) => {
  if (!office.working_hours_start && !office.working_hours_end) return "Timings not available";
  return `${office.working_hours_start || "Opening time"} - ${office.working_hours_end || "Closing time"}`;
};

export const getMapsUrl = (office) => {
  if (!office.latitude || !office.longitude) return "";
  return `https://www.google.com/maps/search/?api=1&query=${office.latitude},${office.longitude}`;
};

export const compactFilters = (filters) =>
  Object.entries(filters).reduce((params, [key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params[key] = value;
    }
    return params;
  }, {});
