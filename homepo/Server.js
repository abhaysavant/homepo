let dotenv = require("dotenv");
dotenv.config();

let express = require('express');
var cookieParser = require('cookie-parser');
let cors = require('cors');
const ConnectDB = require("./Config/db");
const User_Router = require("./Routes/UserRoutes");
const Room_Router = require("./Routes/RoomRoutes");
const Device_Router = require("./Routes/DeviceRoutes");


let app = express();
let port = process.env.PORT;


app.use(express.json());
app.use(cors({
      origin: '*',
      credentials: true
    }))
app.use(cookieParser())



app.use("/", User_Router);
app.use("/", Room_Router);
app.use("/", Device_Router);




app.listen(port,()=>{
    ConnectDB();
    console.log("Server is running at port 6000");
})