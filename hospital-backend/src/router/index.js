import { Router } from "express";
import usersRoutes from './users.route.js';
import patientsRoute from './patient.route.js';
import doctorsRoute from './doctor.route.js';
import receptionistRoute from './receptionist.route.js';    
import appointmentRoute from './appointment.route.js';

const router = Router();

router.use("/users", usersRoutes);
router.use("/patients", patientsRoute);
router.use("/appointments", appointmentRoute);
router.use("/doctors", doctorsRoute);
router.use("/receptionists", receptionistRoute);



export default router;