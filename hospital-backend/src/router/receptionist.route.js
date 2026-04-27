import {Router} from 'express';
import { addReceptionist, deleteReceptionist, getReceptionists, updateReceptionist } from '../controllers/receptionistController.js';

const router = Router();


/*------------------------------------------------------------
1 - GET ALL RECEPTIONISTS
------------------------------------------------------------*/
router.get('/', getReceptionists);

/*------------------------------------------------------------
2 - ADD RECEPTIONISTS   
------------------------------------------------------------*/
router.post('/', addReceptionist);

/*------------------------------------------------------------
3 - DELETE RECEPTIONISTS
------------------------------------------------------------*/
router.delete('/:id', deleteReceptionist);

/*------------------------------------------------------------
4 - UPDATE RECEPTIONISTS
------------------------------------------------------------*/
router.put('/:id', updateReceptionist);


export default router;