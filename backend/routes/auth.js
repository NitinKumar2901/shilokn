import express from 'express'

import {
    login,
    logout,
    refreshToken,
    register,
} from "../controllers/authController.js" ;

const router = express.Router() ;

router.post("/signup" , register) ;
router.post("/login" , login) ;
router.get("/refresh" , refreshToken) ;
router.post("/logout" , logout) ;



export default router ;