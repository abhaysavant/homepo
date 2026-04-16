const { default: mongoose } = require("mongoose");


async function ConnectDB(){
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Database Connected");
    } catch (error) {
        console.log(error);
    }
}

module.exports=ConnectDB