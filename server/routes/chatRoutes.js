import express from 'express';
import {sendMessage} from '../controller/chatController.js' 

const chatRouter = express.Router();

chatRouter.post('/',sendMessage);

export default chatRouter;