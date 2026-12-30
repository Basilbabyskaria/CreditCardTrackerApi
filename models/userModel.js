import mongoose from "mongoose";

const userSchema = mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim:true
  },
  email: {
    type: String,
    required: true,
    lowercase:true,
    trim:true,
    unique:true
  },
  password:{
    type:String,
    required:true,
    select:false
  }
}, {timestamps:true});

export default mongoose.model("userModel", userSchema);
