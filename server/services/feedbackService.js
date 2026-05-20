import { resourceConfig } from "../constants/resourceConfig.js";
import { createResourceService } from "./resourceServiceFactory.js";

export const feedbackService = createResourceService(resourceConfig.feedback);
