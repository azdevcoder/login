const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname))); // Serve o seu index.html

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER, // Configure no Render (Environment Variables)
        pass: process.env.EMAIL_PASS  // Configure no Render (Senhas de App do Google)
    }
});

app.post('/forgot-password', (req, res) => {
    const { email } = req.body;

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Recuperação de Senha | Padrão',
        text: `Olá, utilize este link para redefinir sua senha: https://${req.get('host')}/reset-password`
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) return res.status(500).json({ error: error.message });
        res.status(200).json({ message: 'Sucesso!' });
    });
// Rota para abrir a página de reset
app.get('/reset-password', (req, res) => {
    res.sendFile(path.join(__dirname, 'reset-password.html'));
});
    
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
