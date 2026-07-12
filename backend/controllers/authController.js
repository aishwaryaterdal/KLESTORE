const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const {User}=require('../Model/User')

//register user controller

const register = async(req,res)=>{
    try{
         let {name,email,password}=req.body;
         if(!name || !email || !password){
           return res.status(400).json({
            message:"All fields are Required"
           })
         }


         //check if user is already register
         const existingUser = await User.findOne({email})
         if (existingUser){
            return res.status(400).json({
                message:"User already registered"
            })

         } 
         //password
         const hashedPassword = bcrypt.hashSync(password,10);
         //generate
         const token = jwt.sign({email},process.env.SECRET_KEY,{expiresIn:'365d'})

         await User.create({
            name,
            email,
            password: hashedPassword,
            token,
            role:'user'
         })
         return res.status(200).json({
            message:"Register Successfully"
         })

        }catch(err){
        return res.status(500).json({
            message:"Server error",
            error:err.message
        })
    }
}

//login
const login = async(req,res)=>{
    try{
        
        let {email,password}=req.body;
        if(!email || !password ){
            return res.status(400).json({
                message:"All fields are required"
            })

        }
            //
            const user=await User.findOne({email})
            if(!user){
                return res.status(400).json({
                    message:"User not found,Please register first"
                })
            }
        

        //
        const isMatch=bcrypt.compareSync(password,user.password)
        if(!isMatch){
            return res.status(400).json({
                message:"Invalid password"
            })
        }

        //
        return res.status(200).json({
            id:user.id,
            name:user.name,
            email:user.email,
            role:user.role,
            token:user.token
        })
    }catch(error){
        return res.status(500).json({
            message:"Server error",
            error:error.message
        })
    }
}
module.exports={register,login}