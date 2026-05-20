import { resourceConfig } from "../constants/resourceConfig.js";
import { createResourceService } from "./resourceServiceFactory.js";

export const schemeService = createResourceService(resourceConfig.schemes);

export const listActiveSchemes = (query = {}) =>
  schemeService.list({ query: { ...query, is_active: true } });

export const listSchemesByCategory = (category, query = {}) =>
  schemeService.list({ query: { ...query, category } });
