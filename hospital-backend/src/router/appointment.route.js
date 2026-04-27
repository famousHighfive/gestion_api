import {Router} from 'express';
import { addAppointment, deleteAppointment, getAppointments, updateAppointment } from '../controllers/appointmentsController.js';

const router = Router();


/*------------------------------------------------------------
1 - GET ALL APPPOINTMENTS
------------------------------------------------------------*/
router.get('/', getAppointments);

/*------------------------------------------------------------
2 - ADD APPPOINTMENTS
------------------------------------------------------------*/
router.post('/', addAppointment);

/*------------------------------------------------------------
3 - DELETE APPPOINTMENTS
------------------------------------------------------------*/
router.delete('/:id', deleteAppointment);

/*------------------------------------------------------------
4 - UPDATE APPPOINTMENTS
------------------------------------------------------------*/
router.put('/:id', updateAppointment);


export default router;