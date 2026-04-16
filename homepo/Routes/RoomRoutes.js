const express = require("express");
const { Auth } = require("../Middleware/Auth");
const { Room } = require("../Model/model");

let Room_Router = express.Router();

Room_Router.post("/create", Auth("admin", "guest", "child"), async function (req, res) {
    try {
        let { name } = req.body;
        if (!name) {
            return res.json({ success: false, message: "Room name required" });
        }
        let newRoom = new Room({ name, userId: req.id });
        await newRoom.save();
        return res.json({ success: true, message: "Room Created", data: newRoom });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
});

RoomRouter.get("/get", Auth("admin", "guest", "child"), async function (req, res) {
    try {
        let rooms = await Room.find({ userId: req.id });
        return res.json({ success: true, data: rooms });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
});

Room_Router.post("/update/:id", Auth("admin"), async function (req, res) {
    try {
        let { id } = req.params;
        let { name } = req.body;

        let updatedroom = await Room.findById({ _id: id, userId: req.id });
        if (!updatedroom) return res.json({ success: false ,message: "Room not found" });

        updatedroom.name = name;
        await updatedroom.save();

        return res.json({ success: true, message: "Room Updated", data: updatedroom });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
});

Room_Router.delete("/delete/:id", Auth("admin"), async function (req, res) {
    try {
        let { id } = req.params;
        let deleted = await Room.findOneAndDelete({ _id: id, userId: req.id });
        if (!deleted) {
            return res.json({ success: false, message: "Room not found" });
        }
        return res.json({ success: true, message: "Room Deleted" });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
});

module.exports = Room_Router;