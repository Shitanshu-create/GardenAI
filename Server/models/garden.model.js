import mongoose from "mongoose";




const Ai_Report_Schema = new mongoose.Schema({

    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: false
    },
    plantName:{
        type: String,
        required: [true, "Plant Name is required"]
    },
    plantDescription:{
        type: String,
        required: [true, "Description is Required"]
    },
    plantClimate:{
        type: String,
        required:[ true, "Climate is required"]
    },
    plantLocation:{
        type: String,
        required:[ true, "Location is required"]
    },
    plantSoilType:{
        type: String,
        required:[ true, "Soil is required"]
    },
    plantCareType:{
        enum: ["Low Maintenance", "Moderate Maintenance", "High Maintenance"],
    },
    plantWaterRequirement:{
        type: String,
        required:[ true, "Water Requirement is required"]
    },
    plantSunlightRequirement:{
        type: String,
        required:[ true, "Sunlight Requirement is required"]
    },
    plantSurvivalScore:{
        type: Number,
        required:[ true, "Survival Score is required"]
    },
    category: {
        type: String,
        required: false
    },
    seasonal: {
        type: String,
        required: false
    },
    tag: {
        type: String,
        required: false
    }


},{
    timestamps: true
});



const Ai_Report_Model = mongoose.model("Ai_Report", Ai_Report_Schema);

export default Ai_Report_Model;






