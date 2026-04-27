import fs from 'fs';

const path = "./src/data/appointments.json";

/*----------------------------------------
GET ALL APPPOINTMENTS
----------------------------------------*/
export const getAppointments = (req, res) => {
    const data = fs.readFileSync(path, 'utf-8');
    const appointments = JSON.parse(data);
    res.json(appointments);
};


/*----------------------------------------
ADD APPPOINTMENT
----------------------------------------*/
export const addAppointment = (req, res) => {

    const newAppointment = req.body;

    const data = fs.readFileSync(path, "utf-8")
    const appointments = JSON.parse(data)

    const newId =
        appointments.length > 0
            ? Math.max(...appointments.map(a => a.id)) + 1
            : 1;

    const appointment = {
        id: newId,
        ...newAppointment,
        createdAt: new Date().toISOString()
    }

    appointments.push(appointment);

    fs.writeFileSync(path, JSON.stringify(appointments, null, 2))

    res.status(201).json({
        message: "Rendez-vous ajouté",
        appointment
    })
}


/*----------------------------------------
DELETE APPOINTMENT
----------------------------------------*/
export const deleteAppointment = (req, res) => {

    const id = Number(req.params.id)

    const data = fs.readFileSync(path, "utf-8")
    let appointments = JSON.parse(data)

    appointments = appointments.filter(a => a.id !== id)

    fs.writeFileSync(path, JSON.stringify(appointments, null, 2))

    res.json({
        message: "Rendez-vous supprimé"
    })
}


/*----------------------------------------
UPDATE APPOINTMENT
----------------------------------------*/
export const updateAppointment = (req, res) => {

    const id = Number(req.params.id)
    const updatedData = req.body

    const data = fs.readFileSync(path, "utf-8")
    const appointments = JSON.parse(data)

    const index = appointments.findIndex(a => a.id === id)

    if (index === -1) {
        return res.status(404).json({
            message: "Rendez-vous non trouvé"
        })
    }

    appointments[index] = {
        ...appointments[index],
        ...updatedData
    }

    fs.writeFileSync(path, JSON.stringify(appointments, null, 2))

    res.json({
        message: "Rendez-vous modifié",
        appointment: appointments[index]
    })
}