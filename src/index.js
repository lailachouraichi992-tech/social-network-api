import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import profilRoutes from './routes/profil.route.js';
import amieRoutes from './routes/amie.route.js';
import userRoutes from './routes/user.route.js';




const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Routes
app.use('/profil', profilRoutes);
app.use('/amie', amieRoutes);
app.use('/user', userRoutes);




// MongoDB
mongoose

  .connect('mongodb://localhost:27017/ecole_db')
 


  .then(() => console.log('Connecté à MongoDB'))
  .catch(err => console.error('Erreur MongoDB:', err));

// Serveur
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
