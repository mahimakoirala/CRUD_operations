import User from "../model/userModel.js"

export const create = async(req, res) => {
  try{
    const userData = new User(req.body);
    const {email} = userData; 
    const userExist = await User.findOne({email});
    if(userExist) {
      return res.status(400).json({message: "User already exist."});
    }
    const savedUser = await userData.save();
    res.status(200).json(savedUser);
  } catch(err){
    res.status(500).json({error: "internal server error"});
  }
};

export const fetch = async(req, res) => {
  try{
    const users = await User.find();
    if(users.length === 0) {
      return res.status(404).json({message: "user not found."});
    }
    res.status(200).json(users);
  } catch(err) {
    res.status(500).json({error: "internal server error"});
  }
};

export const update = async(req, res) =>{
  try{
    const id = req.params.id;  //id as parameter
    const userExist = await User.findById({_id:id})
    if (!userExist) {
      return res.status(404).json({message: "User Not found"})
    }
    const updateUser = await User.findByIdAndUpdate(id, req.body, { new: true}) //new: true returns the updated vlaue and not the original
    res.status(201).json(updateUser);
  } catch(err) {
    res.status(500).json({error: "internal server error"});
  }
}

export const deleteUser = async(req, res) => {
  try{
    const id = req.params.id;  //id as parameter
    const userExist = await User.findById({_id:id})
    if (!userExist) {
      return res.status(404).json({message: "User Not found"})
    }
   await User.findByIdAndDelete(id) 
 
  } catch(err) {
    res.status(500).json({error: "internal server error"});
  }
}