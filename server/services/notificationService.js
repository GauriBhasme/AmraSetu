import { resourceConfig } from "../constants/resourceConfig.js";
import { createResourceService } from "./resourceServiceFactory.js";

export const notificationService = createResourceService(resourceConfig.notifications);
