const users = require('../Model/userModel')

const adminMiddleware = async (req,res,next)=>{

    try{

        const userMail = req.payload

        const existingUser = await users.findOne({email:userMail})

        if(existingUser.role === "admin"){
            next()
        }
        else{
            res.status(403).json("Access denied. Admin only.")
        }

    }
    catch(err){
        res.status(500).json(err)
    }
}

module.exports = adminMiddleware