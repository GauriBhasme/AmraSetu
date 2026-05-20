import { supabaseAdmin } from "../config/supabase.js";

const allowedResources = {
  complaints: {
    select:
      "*,departments(id,name),users(id,full_name,email)",
    create: [
      "department_id",
      "title",
      "description",
      "category",
      "priority",
      "attachment_urls",
      "location_latitude",
      "location_longitude",
      "address",
    ],
    update: ["title", "description", "category", "priority", "status", "attachment_urls", "address", "notes"],
    ownedBy: "user_id",
  },
  departments: {
    select: "*",
    create: ["name", "description", "contact_email", "contact_phone", "website"],
    update: ["name", "description", "contact_email", "contact_phone", "website"],
    publicRead: true,
    adminWrite: true,
  },
  schemes: {
    select: "*,departments(id,name)",
    create: [
      "title",
      "description",
      "department_id",
      "category",
      "eligibility_criteria",
      "benefits",
      "application_deadline",
      "official_website",
      "contact_email",
      "contact_phone",
      "documents_required",
      "is_active",
      "priority_order",
    ],
    update: [
      "title",
      "description",
      "department_id",
      "category",
      "eligibility_criteria",
      "benefits",
      "application_deadline",
      "official_website",
      "contact_email",
      "contact_phone",
      "documents_required",
      "is_active",
      "priority_order",
    ],
    publicRead: true,
    adminWrite: true,
  },
  offices: {
    select: "*,departments(id,name)",
    create: [
      "department_id",
      "name",
      "address",
      "city",
      "state",
      "pincode",
      "contact_email",
      "contact_phone",
      "latitude",
      "longitude",
      "working_hours_start",
      "working_hours_end",
    ],
    update: [
      "department_id",
      "name",
      "address",
      "city",
      "state",
      "pincode",
      "contact_email",
      "contact_phone",
      "latitude",
      "longitude",
      "working_hours_start",
      "working_hours_end",
    ],
    publicRead: true,
    adminWrite: true,
  },
  notifications: {
    select: "*",
    create: ["user_id", "title", "message", "type", "complaint_id", "action_url"],
    update: ["title", "message", "type", "is_read", "action_url"],
    ownedBy: "user_id",
  },
  feedback: {
    select: "*,complaints(id,title)",
    create: ["complaint_id", "rating", "comment", "is_anonymous", "feedback_type", "tags"],
    update: ["rating", "comment", "is_anonymous", "feedback_type", "tags"],
    ownedBy: "user_id",
  },
};

const pick = (source, keys) =>
  keys.reduce((payload, key) => {
    if (source[key] !== undefined) {
      payload[key] = source[key];
    }
    return payload;
  }, {});

const getResourceConfig = (req, res) => {
  const config = allowedResources[req.params.resource];
  if (!config) {
    res.status(404).json({ message: "Unknown resource" });
    return null;
  }
  return config;
};

export const listResources = async (req, res) => {
  const config = getResourceConfig(req, res);
  if (!config) return;

  let query = supabaseAdmin.from(req.params.resource).select(config.select).order("created_at", {
    ascending: false,
  });

  if (config.ownedBy && req.user?.role !== "admin") {
    query = query.eq(config.ownedBy, req.user.id);
  }

  const { data, error } = await query;

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  return res.status(200).json({ data });
};

export const getResource = async (req, res) => {
  const config = getResourceConfig(req, res);
  if (!config) return;

  let query = supabaseAdmin.from(req.params.resource).select(config.select).eq("id", req.params.id).single();

  if (config.ownedBy && req.user?.role !== "admin") {
    query = query.eq(config.ownedBy, req.user.id);
  }

  const { data, error } = await query;

  if (error) {
    return res.status(404).json({ message: error.message });
  }

  return res.status(200).json({ data });
};

export const createResource = async (req, res) => {
  const config = getResourceConfig(req, res);
  if (!config) return;

  const payload = pick(req.body, config.create);

  if (config.ownedBy && !payload[config.ownedBy]) {
    payload[config.ownedBy] = req.user.id;
  }

  const { data, error } = await supabaseAdmin
    .from(req.params.resource)
    .insert(payload)
    .select(config.select)
    .single();

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  return res.status(201).json({ data });
};

export const updateResource = async (req, res) => {
  const config = getResourceConfig(req, res);
  if (!config) return;

  let query = supabaseAdmin
    .from(req.params.resource)
    .update(pick(req.body, config.update))
    .eq("id", req.params.id)
    .select(config.select)
    .single();

  if (config.ownedBy && req.user?.role !== "admin") {
    query = query.eq(config.ownedBy, req.user.id);
  }

  const { data, error } = await query;

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  return res.status(200).json({ data });
};

export const deleteResource = async (req, res) => {
  const config = getResourceConfig(req, res);
  if (!config) return;

  let query = supabaseAdmin.from(req.params.resource).delete().eq("id", req.params.id);

  if (config.ownedBy && req.user?.role !== "admin") {
    query = query.eq(config.ownedBy, req.user.id);
  }

  const { error } = await query;

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  return res.status(204).send();
};

