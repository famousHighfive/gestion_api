import { Router } from "express";
import { addPatient, deletePatient, getPatients, updatePatient } from "../controllers/patientsController.js";

const router = Router();


/*------------------------------------------------------------
1 - GET ALL PATIENTS
------------------------------------------------------------*/
router.get('/', getPatients);

/*------------------------------------------------------------
2 - ADD PATIENTS
------------------------------------------------------------*/
router.post('/', addPatient);

/*------------------------------------------------------------
3 - DELETE PATIENTS
------------------------------------------------------------*/
router.delete('/:id', deletePatient);

/*------------------------------------------------------------
4 - UPDATE PATIENTS
------------------------------------------------------------*/
router.put('/:id', updatePatient);




export default router;