import { createResourceController } from "./resourceControllerFactory.js";
import { feedbackService } from "../services/feedbackService.js";

export const feedbackController = createResourceController(feedbackService, "Feedback");
