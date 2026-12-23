import mongoose, { model } from "mongoose";
import { Schema } from "mongoose";

const subscriptionSchema = new Schema({
  subscriber:{
    type: Schema.Types.ObjectId, // v who is subscribing 
    ref:"User"
  },
  channel:{
   type: Schema.Types.ObjectId, // v to whom "subscribe" is subscribing  
   ref: "User" 
  }

},{timestamps:true})

export const Subscription= mongoose.model("Subscription", subscriptionSchema)