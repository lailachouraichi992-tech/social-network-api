import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({

    nom:String,
    prenom:String,
    nombre_damie:String,
    cin:String,   
    numero_du_telophone:String,
    

});

export default mongoose.model('user',userSchema);