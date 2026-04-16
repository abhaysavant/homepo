let express = require('express');
const { User } = require('../Model/model');
const bcrypt = require('bcrypt');
const saltRounds = 10;
var jwt = require('jsonwebtoken');

let User_Router = express.Router();

User_Router.post('/signup', async function (req, res) {
    try {
        let { email, password } = req.body;
        let existUser = await User.findOne({ email });

        if (existUser) return res.json({ success: false, message: "User Already exist with this Email" });

        bcrypt.hash(password, saltRounds, async function (err, hash) {
            if (err) return res.json({ success: false, message: err.message });

            let newUser = new User({ ...req.body, password: hash });
            await newUser.save();

            return res.json({ success: true, message: "User Created Successfully" });
        });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
});

User_Router.post('/login', async function (req, res) {
    try {
        let { email, password } = req.body;
        let existUser = await User.findOne({ email });

        if (!existUser) return res.json({ success: false, message: "User Not Found" });

        bcrypt.compare(password, existUser.password, function (err, result) {
            if (err) return res.json({ success: false, message: err.message });
            if (!result) return res.json({ success: false, message: "Invalid Password" });

            let accessToken = jwt.sign({
                id:existUser._id, role:existUser.role
            }, process.env.ACCESS_TOKEN, { expiresIn: "1m" });

            let refreshToken = jwt.sign({
                id:existUser._id, role:existUser.role
            }, process.env.REFRESH_TOKEN, { expiresIn: "7d" });

            res.cookie("accessToken", accessToken,{
                httpOnly:true,
                secure:false,
                maxAge:60*1000
            });

            res.cookie("refreshToken", refreshToken,{
                httpOnly:true,
                secure:false,
                maxAge:7*24*60*60*1000
            });

            return res.json({success:true, message:"Login Successfully"});
        });
    } catch (error) {
        return res.json({success:false, message:error.message});
    }
});

User_Router.post('/logout', async function (req,res){
    try {
        res.clearCookie("accessToken",{
            httpOnly:true,
            secure:false
        });
        res.clearCookie("refreshToken", {
            httpOnly:"true",
            secure:false
        });
        return res.json({success:true, message:"Logout Successfully"});
    } catch (error) {
        return res.json({success:false, message:error.message});
    }
});

module.exports = User_Router;