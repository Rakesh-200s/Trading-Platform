const mongoose=require('mongoose');
const bcrypt=require('bcrypt');
const Schema=mongoose.Schema;
const userSchema=Schema({
  name:{
    type:String,
    required:true,
    trim:true
  },
  username:{
    type:String,
    required:true,
    unique:true
  },
  email:{
    type:String,
    required:true,
    unique:true,
    trim:true
  },
  password:{
    type:String,
    required:true,

  },
  created:{
    type:Date,
    default:Date.now()
  }
})