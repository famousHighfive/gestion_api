import fs from 'fs';

const path = './src/data/patients.json';

/*----------------------------------------
GET ALL PATIENTS
----------------------------------------*/
export const getPatients = (req, res) => {
    const data = fs.readFileSync(path, 'utf-8');
    const patients = JSON.parse(data);

    res.json(patients);
}


/*----------------------------------------
ADD PATIENT
----------------------------------------*/
export const addPatient = (req, res) => {

    const newPatient = req.body;

    const data = fs.readFileSync(path, "utf-8")
    const patients = JSON.parse(data)

    const newId =
        patients.length > 0
            ? Math.max(...patients.map(p => p.id)) + 1
            : 1;

    const patient = {
        id: newId,
        ...newPatient,
        createdAt: new Date().toISOString()
    }

    patients.push(patient);

    fs.writeFileSync(path, JSON.stringify(patients, null, 2))

    res.status(201).json({
        message: "Patient ajouté",
        patient
    })
}


/*----------------------------------------
DELETE PATIENT
----------------------------------------*/
export const deletePatient = (req, res) => {

    const id = Number(req.params.id)

    const data = fs.readFileSync(path, "utf-8")
    let patients = JSON.parse(data)

    patients = patients.filter(p => p.id !== id)

    fs.writeFileSync(path, JSON.stringify(patients, null, 2))

    res.json({
        message: "Patient supprimé"
    })
};


/*----------------------------------------
UPDATE PATIENT
----------------------------------------*/
export const updatePatient = (req, res) => {

    const id = Number(req.params.id)
    const updatedData = req.body

    const data = fs.readFileSync(path, "utf-8")
    const patients = JSON.parse(data)

    const index = patients.findIndex(p => p.id === id)

    if (index === -1) {
        return res.status(404).json({ message: "Patient non trouvé" })
    }

    patients[index] = {
        ...patients[index],
        ...updatedData
    }

    fs.writeFileSync(path, JSON.stringify(patients, null, 2))

    res.json({
        message: "Patient modifié",
        patient: patients[index]
    })
};