import fs from 'fs';
import jwt from 'jsonwebtoken';

/*------------------------------------------------------------
FONCTION POUR OBTENIR LES USERS
------------------------------------------------------------*/
const getUsers = () => {
    const data = fs.readFileSync('./src/data/users.json', 'utf-8');
    return JSON.parse(data);
}

/*------------------------------------------------------------
    1 - ALL USER
------------------------------------------------------------*/
export const getAllUsers = (req, res) => {
    const users = getUsers()
    return res.status(200).json(users);
}

/*------------------------------------------------------------
    2 - LOGIN
------------------------------------------------------------*/
export const loginUser = (req, res) => {
    // recuperation par destructuration de email et password depuis le body qui sera le formulaire de connexion dans le front
    const { email, password } = req.body;

    // mon tableau des users
    const users = getUsers();

    // je trouve les infos correspondant au informations entre dans le form de login
    const user = users.find(u => u.email === email && u.password === password);

    // Cas A : user non trouve 
    if (!user) {
        return res.status(401).json({ message: 'Email oou password incorrect...' })
    }

    // const { password: _, ...userWithoutPassword } = user; // recommandé pour supprimer le mot de passe de l'objet user, mais on peut aussi faire comme ci-dessous

    // Copier l'utilisateur sans le mot de passe
    const userWithoutPassword = { ...user };

    // Supprimer le mot de passe de l'objet copié
    delete userWithoutPassword.password;

    // Générer un token JWT
    const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role }, // Payload du token
        'SECRET_KEY', // Clé secrète pour signer le token (à stocker dans une variable d'environnement)
        { expiresIn: '1h' } // Durée de validité du token
    )

    // Cas B : user trouve
    return res.status(200).json({ message: 'Connexion reussie', user: userWithoutPassword, token: token }); 
}