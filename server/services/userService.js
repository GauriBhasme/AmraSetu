import { resourceConfig } from "../constants/resourceConfig.js";
import { createResourceService } from "./resourceServiceFactory.js";

export const userService = createResourceService(resourceConfig.users);
