const mongoose = require("mongoose");

const storySchema = new mongoose.Schema(
{
    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true
    },

    story:{
        type:String,
        required:true
    },

    likes:{
        type:Number,
        default:0
    }

},
{
    timestamps:true
});

module.exports = mongoose.model("Story", storySchema);