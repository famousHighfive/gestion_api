import { Router } from "express";
import { isAdmin } from '../middleware/authMiddleware.js';
import { getAllUsers, loginUser } from '../controllers/usersController.js';

/*------------------------------------------------------------
UNE INSTANCE DE ROUTER ( peux remplacer app.get)
------------------------------------------------------------*/
const router = Router();

/*------------------------------------------------------------
1 - ALL USERS
------------------------------------------------------------*/
router.get('/', getAllUsers);

/*------------------------------------------------------------
2 - LOGIN
------------------------------------------------------------*/
router.post('/login', loginUser);

export default router;