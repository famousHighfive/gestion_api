import { Router } from 'express';
import { getDoctors, addDoctor, deleteDoctor, updateDoctor } from "../controllers/doctorsController.js";

const router = Router();

/*------------------------------------------------------------
1 - GET ALL PATIENTS
------------------------------------------------------------*/
router.get('/', getDoctors);

/*------------------------------------------------------------
2 - ADD PATIENTS
------------------------------------------------------------*/
router.post('/', addDoctor);

/*------------------------------------------------------------
3 - DELETE DOCTORS
------------------------------------------------------------*/
router.delete('/:id', deleteDoctor);

/*------------------------------------------------------------
4 - UPDATE DOCTORS
------------------------------------------------------------*/
router.put('/:id', updateDoctor);




export default router;