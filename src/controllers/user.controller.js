import userController from '../models/user.js';


export const getuser= async (req , res ) => 
    {
        const user = await userController.find();
        res.json(user);
};



export const updateuser= async (req , res ) => 
    {        
        const { id } = req.params;
        console.log(id)
        const user = await userController.updateOne({ _id: id },{ $set: req.body });
        res.json(user);
};

export const createuser =async(req , res) => 
    {
        const user = await userController.create(req.body);
         res.json(user);
};

export const deleteuser =async(req , res) => 
    {
        const { id } = req.params;
        await userController.findByIdAndDelete(id);
        res.json({ message: 'user supprimé avec succès' });
};
