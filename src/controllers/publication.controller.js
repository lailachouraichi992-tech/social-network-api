import publicationController from '../models/publication.js';


export const getpublication= async (req , res ) => 
    {
        const publication = await publicationController.find();
        res.json(publication);
};



export const updatepublication= async (req , res ) => 
    {        
        const { id } = req.params;
        console.log(id)
        const publication = await publicationController.updateOne({ _id: id },{ $set: req.body });
        res.json(publication);
};

export const createpublication =async(req , res) => 
    {
        const publication = await publicationController.create(req.body);
         res.json(publication);
};

export const deletepublication =async(req , res) => 
    {
        const { id } = req.params;
        await publicationController.findByIdAndDelete(id);
        res.json({ message: 'publication supprimé avec succès' });
};
