// server.js
const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // si tienes archivos en /public

const FILE = './noticias.json';

// Ruta GET: obtener noticias
app.get('/api/noticias', (req, res) => {
    if (!fs.existsSync(FILE)) {
        fs.writeFileSync(FILE, '[]');
    }
    const data = fs.readFileSync(FILE, 'utf8');
    res.json(JSON.parse(data));
});

// Ruta POST: guardar noticias
app.post('/api/noticias', (req, res) => {
    const noticias = req.body;
    fs.writeFileSync(FILE, JSON.stringify(noticias, null, 2), 'utf8');
    res.status(200).json({ message: 'Noticias guardadas con éxito' });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
