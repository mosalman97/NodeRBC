const jwttoken = require("jsonwebtoken")
const bcrypt = require("bcryptjs")
const User = require("../models/userModal")

const register = async (req,res)=>{
   try {
    const {username,password,role} = req.body
    const hashpassword = await bcrypt.hash(password,10)
 
    const newUser = new User({username,password:hashpassword,role})
    await newUser.save()
    res.status(201).json({
     message:`user registerd with username ${username}`
    })
   } catch (error) {
    res.status(500).json({
      message:`something went to wrong`
     })
   }
} 

const login = async (req,res)=>{
  const {username,password} = req.body
  const user = await User.findOne({username})
  if(!user){
    
  }

}

module.exports={
  register,
  login
}