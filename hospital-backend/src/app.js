/*------------------------------------------------------------
IMPORTATIONS
------------------------------------------------------------*/
import express from 'express';
import cors from 'cors';
import routes from './router/index.js';

const app = express();

// Permet à ton frontend (Vue) de faire des requêtes vers ton backend.
app.use(cors()); // autorise toutes les origines

app.use(express.json()); // il permet de lire le body et met le resultat dans req.body
app.use("/api", routes);



/*------------------------------------------------------------
MIDDLEWARE JSON - Au cas ou aucun url ne passe
------------------------------------------------------------*/
app.use((req, res) => {
    res.status(404).json({ message: "Route non trouvée" });
});

export default app;