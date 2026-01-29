import mongoose from 'mongoose';

const photosShema = new mongoose.Schema({

    nom:String,
    prenom: String,
    image: String,
    story :String,
    publication :String,


});



export default mongoose.model("photos", photosShema);