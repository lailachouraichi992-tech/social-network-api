import mongoose from 'mongoose';

const amieSchema = new mongoose.Schema({

    prenom : String,
    nembre_damie :String,
    message : String,
    message : String

    

});

export default mongoose.model('amie',amieSchema);