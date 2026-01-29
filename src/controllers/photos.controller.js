import photosController from '../models/photos.js';


export const getphotos= async (req , res ) => 
    {
        const photos = await photosController.find();
        res.json(photos);
};



export const updatephotos= async (req , res ) => 
    {        
        const { id } = req.params;
        console.log(id)
        const photos = await photosController.updateOne({ _id: id },{ $set: req.body });
        res.json(photos);
};

export const createphotos =async(req , res) => 
    {
        const photos = await photosController.create(req.body);
         res.json(photos);
};

export const deletephotos =async(req , res) => 
    {
        const { id } = req.params;
        await photosController.findByIdAndDelete(id);
        res.json({ message: 'photos supprimé avec succès' });
};
