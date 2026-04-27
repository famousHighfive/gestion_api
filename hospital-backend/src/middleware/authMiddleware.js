// JWT (JSON Web Token)

export const isAdmin = (req, res, next) => {
    // const admin = false;
    const admin = true;

    if(!admin){
        return res.status(403).json({msg: "Accès non autorisé !"});
    }
    next()
}

export const verifyToken = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(403).json({ message: "Token requis" });
    }

    const token = authHeader.split(" ")[1];

    jwt.verify(token, "SECRET_KEY", (err, decoded) => {

        if (err) {
            return res.status(401).json({ message: "Token invalide" });
        }

        req.user = decoded;

        next();
    });
};

// Je suis en train d'apprendre l'authentification avec **JWT (jsonwebtoken)** dans un projet **Node.js / Express**.
// J'ai déjà un système de login qui lit les utilisateurs depuis un fichier `users.json` et je veux :

// 1. Générer un **token JWT lors du login**
// 2. Retourner le token dans la réponse
// 3. Créer un **middleware pour vérifier le token**
// 4. Protéger certaines routes avec ce middleware
// 5. Utiliser le **header Authorization: Bearer token**

// Peux-tu me réexpliquer étape par étape comment intégrer JWT proprement dans mon projet ?

// famoushighfive_db_user
// Jesuisriche2026@








/*------------------------------------------------------------
C’est quoi un Middleware ?

Un middleware est une fonction qui s’exécute entre la requête du client et la réponse du serveur.

Quand un utilisateur fait une requête à ton serveur (par exemple /api/users), la requête ne va pas directement dans le contrôleur.

Elle passe d’abord par un ou plusieurs middlewares.

Client (frontend)
      |
      v
  Middleware
      |
      v
  Controller
      |
      v
  Response

  | Middleware       | Utilité                                |
| ---------------- | -------------------------------------- |
| Auth middleware  | vérifier si l'utilisateur est connecté |
| Admin middleware | vérifier si c'est un admin             |
| Logger           | enregistrer les requêtes               |
| Validation       | vérifier les données envoyées          |

-------------------------------------------------------------*/