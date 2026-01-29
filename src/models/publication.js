import mongoose from 'mongoose';

const publicationShema = new mongoose.Schema({

    nom:String,
    prenom: String,
    image: String,
    story :String,
    publication :String,


});



export default mongoose.model("publication", publicationShema);