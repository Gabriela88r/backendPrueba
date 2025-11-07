import express from 'express';
import Usuario from '../models/usuario.js';

const router = express.Router();

// REGISTRO
router.post('/register', async (req, res) => {
    const { nombre, email, password } = req.body;

    try {
        const existe = await Usuario.findOne({ email });
        if (existe) return res.json({ msg: 'El usuario ya existe' });

        const nuevoUsuario = new Usuario({ nombre, email, password });
        await nuevoUsuario.save();

        res.json({ msg: 'Usuario registrado correctamente' });
    } catch (error) {
        res.status(500).json({ msg: 'Error en el servidor' });
    }
});

// LOGIN
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const usuario = await Usuario.findOne({ email });
    if (!usuario || usuario.password !== password)
        return res.json({ msg: 'Credenciales incorrectas' });

    res.json({ msg: `Bienvenido ${usuario.nombre}` });
});

export default router;
