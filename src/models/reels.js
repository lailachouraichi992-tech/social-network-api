import mongoose from 'mongoose';

const reelsShema = new mongoose.Schema({

    nom:String,
    prenom: String,
    image: String,
    story :String,
    publication :String,


});



export default mongoose.model("reels", reelsShema);