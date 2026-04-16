const mongoose = require("mongoose");


const UserSchema = new mongoose.Schema({
    name:{type:String, required:true},
    email:{type:String, required:true, unique:true},
    password:{type:String, require:true},
    role:{type:String, enum:["admin", "guest", "child"], default:"child"},
}, {
    timestamps:true,
});


const RoomSchema = new mongoose.Schema({
    name:{type:String, required:true},
    userId:{type:mongoose.Schema.Types.ObjectId, ref:"User"},
},{
    timestamps:true,
});


const deviceSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, required: true },
    roomId: {type: mongoose.Schema.Types.ObjectId, ref: "Room"},
    userId: {type: mongoose.Schema.Types.ObjectId, ref: "User"},
    isConnected: {type: Boolean, default: false},
    status: {type: String, enum: ["ON", "OFF", "STANDBY", "MALFUNCTION"], default: "OFF" },
    settings: {
        brightness: {type:Number},
        color: {type:String},
        temperature: {type:Number},
        speed: {type:String}
    }
}, { 
    timestamps: true
});

const User = mongoose.model('User', UserSchema);
const Room = mongoose.model('Room', RoomSchema);
const Device = mongoose.model("Device", deviceSchema);

module.exports = { User, Room, Device };
