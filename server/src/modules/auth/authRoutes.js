import {Router} from 'express';
import {signupValidation, loginValidation} from './authValidation.js';
import validateMiddleware from '../../middleware/validateMiddleware.js';
import {signup, login, verifyOtp} from './authController.js';

const router=Router();

router.post("/signup", signupValidation, validateMiddleware, signup);
router.post("/login", loginValidation, validateMiddleware, login);
router.post("/verify-otp", verifyOtp);
export default router;