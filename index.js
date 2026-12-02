const express = require('express');
const cors = require('cors');
const app = express();

// Middleware para recibir JSON
app.use(express.json());
// Middleware para permitir conexiones desde fuera de localhost o servidor
app.use(cors());


// ID
let siguienteId = 3;

// Arreglo de películas
let peliculas = [
    {
        id: 1,
        nombre: 'Interestelar',
        director: 'Christopher Nolan',
        duracion: 169,
        imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN6MBU9VxzNxqU0gzzOsgDR0Mpxn4_6BDHIzD-Xc8YaQ&s=10',
        año: 2014,
        calificacion: 8.7
    },
    {
        id: 2,
        nombre: 'Inception',
        director: 'Christopher Nolan',
        duracion: 148,
        imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrrFOFA31IxsW8YTci1RxsdapEdUHace1q7tLb43EE0w&s=10',
        año: 2010,
        calificacion: 8.8
    }
];

// READ - Ruta base
app.get('/', (req, res) => {
    res.status(200).json({
        mensaje: 'Bienvenido API de Peliculas'
    });
});

// READ - Obtener todas las películas
app.get('/peliculas', (req, res) => {
    res.status(200).json({
        mensaje: 'Lista de películas',
        datos: peliculas
    });
});

// READ - Obtener una película por ID
app.get('/peliculas/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const pelicula = peliculas.find(p => p.id === id);

    if (!pelicula) {
        return res.status(404).json({
            mensaje: 'Película no encontrada'
        });
    }

    res.status(200).json(pelicula);
});

// CREATE - Agregar una película
app.post('/peliculas', (req, res) => {
    const nuevaPelicula = {
        id: siguienteId++,
        nombre: req.body.nombre,
        director: req.body.director,
        duracion: req.body.duracion,
        imagen: req.body.imagen,
        año: req.body.año,
        calificacion: req.body.calificacion
    };

    peliculas.push(nuevaPelicula);

    res.status(201).json({
        mensaje: 'Película agregada correctamente',
        datos: nuevaPelicula
    });
});

// UPDATE - Modificar una película
app.put('/peliculas/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const pelicula = peliculas.find(p => p.id === id);

    if (!pelicula) {
        return res.status(404).json({
            mensaje: 'Película no encontrada'
        });
    }

    pelicula.nombre = req.body.nombre;
    pelicula.director = req.body.director;
    pelicula.duracion = req.body.duracion;
    pelicula.imagen = req.body.imagen;
    pelicula.año = req.body.año;
    pelicula.calificacion = req.body.calificacion;

    res.status(200).json({
        mensaje: 'Película actualizada correctamente',
        datos: pelicula
    });
});

// DELETE - Eliminar una película
app.delete('/peliculas/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const indice = peliculas.findIndex(p => p.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensaje: 'Película no encontrada'
        });
    }

    peliculas.splice(indice, 1);

    res.status(200).json({
        mensaje: 'Película eliminada correctamente'
    });
});

// Iniciar servidor
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});
