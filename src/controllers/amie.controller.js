import amieController from '../models/amie.js';


export const getamie= async (req , res ) => 
    {
        try {
            const amies = await amieController.find();
            res.json(amies);
        } catch (error) {
            console.error("❌ Erreur getamie :", error);
            res.status(500).json({ message: error.message });
  }
};


export const updateamie= async (req , res ) => 
    {        
        const { id } = req.params;
        console.log(id)
        const amie = await amieController.updateOne({ _id: id },{ $set: req.body });
        res.json(amie);
};

export const createamie =async(req , res) => 
    {
        const amie = await amieController.create(req.body);
        res.json(amie);
};

export const deleteamie =async(req , res) => 
    {
        const { id } = req.params;
        await amieController.findByIdAndDelete(id);
        res.json({ message: 'amie supprimé avec succès' });
};
