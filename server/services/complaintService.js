import { resourceConfig } from "../constants/resourceConfig.js";
import { createResourceService } from "./resourceServiceFactory.js";

export const complaintService = createResourceService(resourceConfig.complaints);
