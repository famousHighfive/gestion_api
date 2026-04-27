import fs from 'fs';

const path = './src/data/doctors.json';

/*----------------------------------------
GET ALL DOCTORS
----------------------------------------*/
export const getDoctors = (req, res) => {
    const data = fs.readFileSync(path, 'utf-8');
    const doctors = JSON.parse(data);

    res.json(doctors);
}

/*----------------------------------------
ADD DOCTOR
----------------------------------------*/
export const addDoctor = (req, res) => {

    const newDoctor = req.body;

    const data = fs.readFileSync(path, 'utf-8');
    const doctors = JSON.parse(data);

    const newId =
        doctors.length > 0
            ? Math.max(...doctors.map(d => d.id)) + 1
            : 1;


    const doctor = {
        id: newId,
        ...newDoctor,
        createdAt: new Date().toISOString()
    }

    doctors.push(doctor);

    fs.writeFileSync(path, JSON.stringify(doctors, null, 2));

    res.status(201).json({
        message: 'Docteur ajouté',
        doctor
    })

}

/*----------------------------------------
DELETE DOCTOR
----------------------------------------*/
export const deleteDoctor = (req, res) => {

    const id = Number(req.params.id)

    const data = fs.readFileSync(path, "utf-8")
    let doctors = JSON.parse(data)

    doctors = doctors.filter(p => p.id !== id)

    fs.writeFileSync(path, JSON.stringify(doctors, null, 2))

    res.json({
        message: "Docteur supprimé"
    })
};


/*----------------------------------------
UPDATE DOCTOR
----------------------------------------*/
export const updateDoctor = (req, res) => {

    const id = Number(req.params.id)
    const updatedData = req.body

    const data = fs.readFileSync(path, "utf-8")
    const doctors = JSON.parse(data)

    const index = doctors.findIndex(p => p.id === id)

    if (index === -1) {
        return res.status(404).json({ message: "Docteur non trouvé" })
    }

    doctors[index] = {
        ...doctors[index],
        ...updatedData
    }

    fs.writeFileSync(path, JSON.stringify(doctors, null, 2))

    res.json({
        message: "Docteur modifié",
        doctor: doctors[index]
    })
};