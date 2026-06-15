const express=require('express');
const {signup}=require('../controllers/signupController');
const {login}=require('../controllers/loginController');
const authMiddleware=require('../middleware/authMiddleware');
const router=express.Router();
router.post('/signup',signup);
router.post('/login',login);
router.get('/profile',authMiddleware,(req,res)=>{
  res.json({ message:'Protected profile',user:req.user});
});
module.exports=router;