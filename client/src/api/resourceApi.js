import httpClient from "./httpClient";

export const listResource = (resource, params = {}) => httpClient.get(`/${resource}`, { params });
export const getResourceById = (resource, id) => httpClient.get(`/${resource}/${id}`);
export const createResource = (resource, payload) => httpClient.post(`/${resource}`, payload);
export const updateResource = (resource, id, payload) => httpClient.patch(`/${resource}/${id}`, payload);

export const api = {
  schemes: {
    list: (params) => listResource("schemes", params),
    get: (id) => getResourceById("schemes", id),
    byCategory: (category, params) => httpClient.get(`/schemes/category/${category}`, { params }),
  },
  complaints: {
    list: (params) => listResource("complaints", params),
    mine: (params) => httpClient.get("/complaints/my-complaints", { params }),
    get: (id) => getResourceById("complaints", id),
    create: (payload) => createResource("complaints", payload),
    update: (id, payload) => updateResource("complaints", id, payload),
  },
  users: {
    me: () => httpClient.get("/users/me"),
    updateMe: (payload) => httpClient.patch("/users/me", payload),
  },
  notifications: {
    list: (params) => listResource("notifications", params),
    update: (id, payload) => updateResource("notifications", id, payload),
  },
  feedback: {
    list: (params) => listResource("feedback", params),
    create: (payload) => createResource("feedback", payload),
  },
};
