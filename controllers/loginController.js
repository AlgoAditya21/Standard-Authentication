const jwt=require('jsonwebtoken');
const users=require('../data/users');
const JWT_SECRET='secretkey123';

function login(req,res){
  const {email,password}=req.body;
  if(!email || !password){
    return res.status(400).json({ message:'email and password are required'});
  }
  const user=users.find(
    (item)=>item.email===email && item.password===password
  );
  if(!user){
    return res.status(401).json({message:'invalid email ya password'});
  }
  const payload={id:user.id,name:user.name,email:user.email};
  const token=jwt.sign(payload,JWT_SECRET,{expiresIn:'1h'});
  return res.json({message:'login successful',token});
}
module.exports={login};