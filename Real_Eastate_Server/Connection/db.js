const mongoose = require("mongoose")
const connactionString = process.env.connactionString
mongoose.connect(connactionString).then(res => {
    console.log("realestate-server successfully connected to MongoDb");

}).catch((error) => {
    console.log("connection failed...");
    console.log(error);


})
