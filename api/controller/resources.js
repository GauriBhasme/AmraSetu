import { supabaseAdmin } from "../config/supabase.js";
import { moderateReview } from "../services/reviewModerationService.js";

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
    select: "*",
    create: [
      "Assigned Category",
      "Scheme Name",
      "Scheme Type",
      "Eligibility Criteria",
      "Required Documents",
      "Benefits of Scheme",
      "Application Process",
      "Official Website Link",
      "Processing Time",
      "Related offices",
    ],
    update: [
      "Assigned Category",
      "Scheme Name",
      "Scheme Type",
      "Eligibility Criteria",
      "Required Documents",
      "Benefits of Scheme",
      "Application Process",
      "Official Website Link",
      "Processing Time",
      "Related offices",
    ],
    publicRead: true,
    adminWrite: true,
  },
  offices: {
    select: "*",
    create: [
      "Assigned Category",
      "Office Name",
      "Office Type",
      "Department Name",
      "Address",
      "Contact Number",
      "Working Hours",
      "Services Provided",
      "Google Maps Link",
    ],
    update: [
      "Assigned Category",
      "Office Name",
      "Office Type",
      "Department Name",
      "Address",
      "Contact Number",
      "Working Hours",
      "Services Provided",
      "Google Maps Link",
    ],
    publicRead: true,
    adminWrite: true,
  },
  businesses: {
    select: "*",
    create: [
      "user_id",
      "name",
      "category",
      "description",
      "email",
      "contact",
      "address",
      "pincode",
      "gstin",
      "pan",
      "timings",
      "website",
      "trust_score",
      "is_verified",
    ],
    update: [
      "name",
      "category",
      "description",
      "email",
      "contact",
      "address",
      "pincode",
      "gstin",
      "pan",
      "timings",
      "website",
      "trust_score",
      "is_verified",
    ],
    ownedBy: "user_id",
    publicRead: true,
  },
  events: {
    select: "*",
    create: [
      "business_id",
      "user_id",
      "name",
      "type",
      "description",
      "date",
      "timings",
      "address",
      "contact",
      "image_url",
      "approval_status",
      "rating",
    ],
    update: [
      "business_id",
      "name",
      "type",
      "description",
      "date",
      "timings",
      "address",
      "contact",
      "image_url",
      "approval_status",
      "rating",
    ],
    ownedBy: "user_id",
    publicRead: true,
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
  reviews: {
    tableName: "feedback",
    select: "*,users(full_name,email)",
    create: ["rating", "comment", "is_anonymous", "feedback_type", "tags", "visitType", "serviceRating", "reviewText", "visitDate", "photos"],
    update: ["rating", "comment", "is_anonymous", "feedback_type", "tags"],
    ownedBy: "user_id",
    publicRead: true,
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

  const tableName = config.tableName || req.params.resource;
  let query = supabaseAdmin.from(tableName).select(config.select);

  query = query.order("created_at", {
    ascending: false,
  });

  if (config.ownedBy && req.user?.role !== "admin") {
    if (!config.publicRead || req.query.my_owned === "true") {
      query = query.eq(config.ownedBy, req.user.id);
    }
  }

  // Generic and Custom Query Parameters Filtering
  for (const key of Object.keys(req.query)) {
    if (key === "my_owned") continue;

    if (key === "tags") {
      const tagsArr = Array.isArray(req.query.tags) ? req.query.tags : [req.query.tags];
      query = query.contains("tags", tagsArr);
    } else if (key === "business_id" && req.params.resource === "reviews") {
      // Reviews maps to feedback table which has no business_id column, so filter tags
      query = query.contains("tags", [`business_id:${req.query.business_id}`]);
    } else {
      // Allow filtering by other query params if they exist in the request
      query = query.eq(key, req.query[key]);
    }
  }

  const { data, error } = await query;

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  let resultData = data;
  if (req.params.resource === "reviews") {
    const isAdmin = req.user?.role === "admin";
    resultData = data.filter((rev) => {
      let status = "approved";
      try {
        if (rev.comment && rev.comment.startsWith("{") && rev.comment.endsWith("}")) {
          const parsed = JSON.parse(rev.comment);
          status = parsed.moderation?.status || "approved";
        }
      } catch (e) {}
      return status === "approved" || isAdmin || (req.user && rev.user_id === req.user.id);
    });
  }

  return res.status(200).json({ data: resultData });
};

export const getResource = async (req, res) => {
  const config = getResourceConfig(req, res);
  if (!config) return;

  const tableName = config.tableName || req.params.resource;
  let query = supabaseAdmin.from(tableName).select(config.select).eq("id", req.params.id).single();

  if (config.ownedBy && req.user?.role !== "admin") {
    if (!config.publicRead) {
      query = query.eq(config.ownedBy, req.user.id);
    }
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

  // Custom defaults for reviews (feedback table)
  if (req.params.resource === "reviews") {
    payload.feedback_type = payload.feedback_type || "service_quality";

    const bizTag = payload.tags?.find((t) => t.startsWith("business_id:"));
    const businessId = bizTag ? bizTag.split(":")[1] : null;
    const reviewText = payload.comment || payload.reviewText || "";

    // Call moderation service
    const moderation = await moderateReview(reviewText, req.user.id, businessId);

    // Structure and serialize review comment
    payload.comment = JSON.stringify({
      visitType: payload.visitType || "General",
      serviceRating: Number(payload.serviceRating || payload.rating || 5),
      comment: reviewText,
      visitDate: payload.visitDate || new Date().toISOString().split("T")[0],
      photos: payload.photos || [],
      moderation: {
        riskScore: moderation.riskScore,
        status: moderation.status,
        details: moderation.details,
      },
    });

    payload.rating = Number(payload.rating || payload.serviceRating || 5);
    payload.tags = payload.tags || [];
    payload.tags.push(`status:${moderation.status}`);

    // Clean up non-column fields from payload so we don't send them to Supabase
    delete payload.visitType;
    delete payload.serviceRating;
    delete payload.visitDate;
    delete payload.photos;
    delete payload.reviewText;
  }

  const tableName = config.tableName || req.params.resource;

  const { data, error } = await supabaseAdmin
    .from(tableName)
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

  const tableName = config.tableName || req.params.resource;

  let query = supabaseAdmin
    .from(tableName)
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

  const tableName = config.tableName || req.params.resource;

  let query = supabaseAdmin.from(tableName).delete().eq("id", req.params.id);

  if (config.ownedBy && req.user?.role !== "admin") {
    query = query.eq(config.ownedBy, req.user.id);
  }

  const { error } = await query;

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  return res.status(204).send();
};

