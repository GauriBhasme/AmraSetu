import express from 'express';
import {sendMessage} from '../controller/chatController' 

const chatRouter = express.Router();

chatRouter.post('api/chat/',(req,res)=>{

});

export default chatRouter;