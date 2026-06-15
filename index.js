const express=require('express');
const authRoutes=require('./routes/authRoutes');

const app=express();
const PORT=process.env.PORT || 4000;
app.use(express.json());
app.use('/auth',authRoutes);

app.use((req,res)=>{
    res.status(404).json({message:"page not found"})
})

app.listen(PORT,()=>{
    console.log(`server listening on ${PORT}`)
})