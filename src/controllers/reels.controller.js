import reelsController from '../models/reels.js';


export const getreels= async (req , res ) => 
    {
        const reels = await reelsController.find();
        res.json(reels);
};



export const updatereels= async (req , res ) => 
    {        
        const { id } = req.params;
        console.log(id)
        const reels = await reelsController.updateOne({ _id: id },{ $set: req.body });
        res.json(reels);
};

export const createreels =async(req , res) => 
    {
        const reels = await reelsController.create(req.body);
         res.json(reels);
};

export const deletereels =async(req , res) => 
    {
        const { id } = req.params;
        await reelsController.findByIdAndDelete(id);
        res.json({ message: 'reels supprimé avec succès' });
};
