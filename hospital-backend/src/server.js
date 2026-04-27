import app from './app.js';

const PORT = 8000;

/*------------------------------------------------------------
ENVOI DES REQUETTES SUR LE PORT 8000
------------------------------------------------------------*/
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});