import { createResourceController } from "./resourceControllerFactory.js";
import { notificationService } from "../services/notificationService.js";

export const notificationController = createResourceController(notificationService, "Notifications");
