import profilController from '../models/profil.js';


export const getprofil= async (req , res ) => 
    {
        const profil = await profilController.find();
        res.json(profil);
};



export const updateprofil= async (req , res ) => 
    {        
        const { id } = req.params;
        console.log(id)
        const profil = await profilController.updateOne({ _id: id },{ $set: req.body });
        res.json(profil);
};

export const createprofil =async(req , res) => 
    {
        const profil = await profilController.create(req.body);
         res.json(profil);
};

export const deleteprofil =async(req , res) => 
    {
        const { id } = req.params;
        await profilController.findByIdAndDelete(id);
        res.json({ message: 'profil supprimé avec succès' });
};
