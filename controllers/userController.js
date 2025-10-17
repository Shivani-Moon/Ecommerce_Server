const {User} = require("../models");
const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken')
require('dotenv').config()


async function register(req,res){
   try {
    const { name, email, password, role} = req.body;

    const existing = await User.findOne({ where: {email}});
    if (existing) return res.status(400).json({ error: "User already exixts"});

    const user = await User.create({ name, email, password, role});
    res.json({ id: user.id, name: user.name, email: user.email, role: user.role})

} catch (error) {
    res.status(500).json({error: error.message});
   }
}

async function login(req,res){
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email }});
    if(!user) return res.status(404).json({error: "User not found"});

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) return res.ststus(400).json({error: "Invalid credentials"});

    const token = jwt.sign({id:user.id, roll:user.role}, process.env.SECRET_KEY, {expiresIn: '1h'})

    res.json({message: "Login successful", token:token})
  } catch (error) {
    res.status(500).json({error: error.message});
  }
}

function getUserInfo(req,res){

}

module.exports ={
    register,
    login,
    getUserInfo
}