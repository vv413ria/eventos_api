const express = require('express');
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/eventos')
    .then(() => console.log('Conectado a MongoDB'))
    .catch(error => console.log('Error de conexión:', error));

const app = express();
app.use(express.json());

app.use('/recintos', require('./routes/recintos'));
app.use('/eventos', require('./routes/eventos'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Servidor en el puerto ' + PORT));