import 'express'
import {registerOrUpdateUser, getCurrentUser, upgradeUser} from '../../controller/auth';

const authRouter = express.Router()


authRouter.post('/login',(req,res)={

});

authRouter.post('/register',registerOrUpdateUser);

authRouter.post('/login/anonymous',(req,res)={

});
authRouter.post('/logout',(req,res)={

});

//anonymous to verified login wala user
authRouter.post('/upgrade',upgradeUser);

//get the profile of currently authenticated user
authRouter.get('/me',getCurrentUser);
