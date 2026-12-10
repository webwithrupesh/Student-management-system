const User = require("../models/user.models");

// create user 
const createUser = async (req, res) =>{
    try{
        const {name, email, address} = req.body;

        const userExists = await User.findOne({email});

        if(userExists){
            return res.status(409).json({message: "User Already Exists.."});
        }

        const newUser = new User({
           name,
           email,
           address
        });

        await newUser.save();

        res.status(200).json({message:"user created Successfully..."});
    }

    catch(err){
        console.log("User not created", err);
    }
}


// Get All User

const getAllUser = async (req, res) =>{
    const userData = await User.find();

    if(!userData || userData.length ===0  ){
        return res.status(404).json({message:"User not found"});
    }

    res.status(200).json({users:userData});
}


// Get User by Id

const getUserById = async (req, res) => {
    try{

        const { id } = req.params;
    
        const user = await User.findById(id);

        if(!user){
            return res.status(404).json({message:"User not found"});
        }

        res.status(200).json({user:user});
    } catch(err){
        console.log(err);

        return res.status(200).json({message:"Internal server Error"});
    }
};

// Update user

const update = async (req, res) =>{
    try {
        const {id} = req.params;

        const updateduser = await User.findByIdAndUpdate(id, req.body, {returnDocument:'after'});
        res.status(200).json({message:"User updated successfully", user:updateduser});

        
    } catch (error) {
        res.status(500).json({message:error.message});
        
    }
}


// Delete functionality

const deleteUser = async (req, res) =>{

    try{

        const {id} = req.params;
    
    
        const deletedUser = await User.findByIdAndDelete(id);

        if(!deletedUser){
            return res.status(404).json({message:"User not found"});
        }

        res.status(200).json({message:"User delete successfully..."});
    }
    catch(error){
        console.log(error);

        res.status(500).json({message:"Internal Server Error"});
    }



}




module.exports={createUser, getAllUser, getUserById, update,deleteUser };