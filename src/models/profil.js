import mongoose from 'mongoose';

const profilShema = new mongoose.Schema({

    nom:String,
    prenom: String,
    image: String,
    story :String,
    publication :String,


});



export default mongoose.model("profil", profilShema);