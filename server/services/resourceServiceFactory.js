import { supabaseAdmin } from "../config/supabase.js";
import { pick } from "../helpers/pick.js";
import { applyFilters, applyTextSearch, getSortConfig } from "../utils/queryBuilder.js";
import { createPaginationMeta, getPagination } from "../utils/pagination.js";

export const createResourceService = (config) => {
  const list = async ({ query = {}, user = null, mine = false } = {}) => {
    const { page, limit, from, to } = getPagination(query);
    const sortConfig = getSortConfig(query.sort, config.sortable);

    let request = supabaseAdmin
      .from(config.table)
      .select(config.select, { count: "exact" })
      .order(sortConfig.column, { ascending: sortConfig.ascending })
      .range(from, to);

    request = applyTextSearch(request, config.searchFields, query.search || query.q);
    request = applyFilters(request, query, config.filters);

    if (mine && config.ownerColumn) {
      request = request.eq(config.ownerColumn, user.id);
    }

    const { data, error, count } = await request;
    if (error) throw error;

    return {
      data: data || [],
      pagination: createPaginationMeta({ page, limit, count }),
    };
  };

  const getById = async (id, { user = null, mine = false } = {}) => {
    let request = supabaseAdmin.from(config.table).select(config.select).eq("id", id).single();
    if (mine && config.ownerColumn) request = request.eq(config.ownerColumn, user.id);

    const { data, error } = await request;
    if (error) throw error;
    return data;
  };

  const create = async (body, { user = null } = {}) => {
    const payload = pick(body, config.create);
    if (config.ownerColumn && user?.id) payload[config.ownerColumn] = user.id;

    const { data, error } = await supabaseAdmin.from(config.table).insert(payload).select(config.select).single();
    if (error) throw error;
    return data;
  };

  const update = async (id, body, { user = null, mine = false } = {}) => {
    let request = supabaseAdmin
      .from(config.table)
      .update(pick(body, config.update))
      .eq("id", id)
      .select(config.select)
      .single();

    if (mine && config.ownerColumn) request = request.eq(config.ownerColumn, user.id);

    const { data, error } = await request;
    if (error) throw error;
    return data;
  };

  return { list, getById, create, update };
};
