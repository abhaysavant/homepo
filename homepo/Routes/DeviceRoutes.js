const express = require("express");
const { Auth } = require("../Middleware/Auth");
const { Device, Room } = require("../Model/model");

const Device_Router = express.Router();

Device_Router.post("/create", Auth("admin"), async function (req, res) {
    try {
        let { name, type, roomId } = req.body;

        if (!name || !type || !roomId) {
            return res.json({ success: false, message: "All fields required" });
        }

        let room = await Room.findOne({ _id: roomId, userId: req.id });
        if (!room) {
            return res.json({ success: false, message: "Invalid Room" });
        }

        let newDevice = new Device({ name, type, roomId, userId: req.id }); 
        await newDevice.save();

        return res.json({ success: true, message: "Device Created", data: newDevice });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
});

Device_Router.post("/connect/:id", Auth("admin"), async function (req, res) {
    try {
        let { id } = req.params;

        let device = await Device.findOne({ _id: id, userId: req.id });
        if (!device) {
            return res.json({ success: false, message: "Device not found" });
        }

        device.isConnected = true;
        device.status = "STANDBY";
        await device.save();

        return res.json({ success: true, message: "Device Connected", data: device });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
});

Device_Router.get("/get", Auth("admin", "guest", "child"), async function (req, res) {
    try {
        let devices = await Device.find({ userId: req.id });
        return res.json({ success: true, data: devices });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
});

Device_Router.post("/update/:id", Auth("admin", "guest"), async function (req, res) {
    try {
        let { id } = req.params;
        let { status, settings } = req.body;

        let device = await Device.findOne({ _id: id, userId: req.id });
        if (!device) {
            return res.json({ success: false, message: "Device not found" });
        }

        if (!device.isConnected) {
            return res.json({ success: false, message: "Device not connected" });
        }

        if (status) device.status = status;
        if (settings) {
            device.settings = { ...device.settings, ...settings };
        }
        await device.save();

        return res.json({ success: true, message: "Device Updated", data: device });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
});

Device_Router.delete("/delete/:id", Auth("admin"), async function (req, res) {
    try {
        let { id } = req.params;

        let deleted = await Device.findOneAndDelete({ _id: id, userId: req.id});
        if (!deleted) {
            return res.json({ success: false, message: "Device not found" });
        }

        return res.json({ success: true, message: "Device Deleted" });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
});

module.exports = Device_Router;