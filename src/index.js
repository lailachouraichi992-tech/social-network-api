import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import profilRoutes from './routes/profil.route.js';
import amieRoutes from './routes/amie.route.js';
import publicationRoutes from './routes/publication.route.js';
import photosRoutes from './routes/photos.route.js';
import reelsRoutes from './routes/reels.route.js';







const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Routes
app.use('/profil', profilRoutes);
app.use('/amie', amieRoutes);
app.use('/publication', publicationRoutes);
app.use('/photos', photosRoutes);
app.use('/reels', reelsRoutes);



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
