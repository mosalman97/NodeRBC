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
 try {
  const {username,password} = req.body
  const user = await User.findOne({username})
  if(!user){
    return  res.status(400).json({
      message:`user with ${username} not found`
     })
  }
  const isMatch = await bcrypt.compare(password,user.password)
  if(!isMatch){
    return  res.status(400).json({
      message:`Invalid credentails`
     })
  }

  const token = jwttoken.sign({
    id:user._id,
    role:user.role
  },process.env.JWT_SECRET,{expiresIn:"1h"})

  res.status(200).json({
   token
  })

 } catch (error) {
  res.status(500).json({
    message:`something went to wrong`
   })
 }

}

module.exports={
  register,
  login
}