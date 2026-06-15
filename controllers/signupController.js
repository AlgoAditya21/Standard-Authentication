const users=require('../data/users');
function signup(req,res){
    const {name,email,password,confirmPassword}=req.body;
    if(!name || !email || !password || !confirmPassword){
        res.status(400).json({message:"name,email,password and confirmPassword are required"})
    }
    if(password!==confirmPassword){
        res.status(400).json({ message:'password does not match'});
  }
  const existingUser=users.find((user)=>user.email===email);
  if(existingUser){
    return res.status(400).json({ message:'email is registered'});
  }
  const newUser={id:Date.now().toString(),name,email,password};
  users.push(newUser);

  return res.status(201).json({message:'signup is successful',user:{ id:newUser.id,name,email}});
}
module.exports={signup};
