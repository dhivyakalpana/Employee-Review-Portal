const User= require ("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


exports.register = async (req , res ) => {
    const { name , email, password, role} = req.body;


    try{
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"User Already Registered"})
        }


        const hashedPassword = await bcrypt.hash (password,10);
        const user = new User ({name, email, password: hashedPassword,role});

        await user.save();
        res.status(201).json({ message : "User Registered SuccessFully"});
    } 

    catch(err){
        console.error(err);
        res.status(500).json({ message : err.message});
    }
};

exports.login = async (req, res) => {
    const { email, password} = req.body;

    try{
        const user = await User.findOne({ email });
        if(!user){
            return res.status(404).json({ message : "User not Found"});
        }

        const isPasswordCorrect = await bcrypt.compare (password, user.password);
        if(!isPasswordCorrect){
            return res.status(400).json({ message : "Invalid Credentials"});
        }

        const token = jwt.sign ({ id: user._id }, process.env.JWT_SECRET ,{ expiresIn : "1d"});
        res.json({ token , user : { id: user._id , name: user. name, email: user.email, role: user.role}});
    }

    catch(err){
        res.status(500).json({ message : err.message});
    }
}




































































































