import fs from 'fs';

const path = "./src/data/receptionists.json";

/*----------------------------------------
GET ALL RECEPTIONISTS
----------------------------------------*/
export const getReceptionists = (req, res) => {
    const data = fs.readFileSync(path, 'utf-8');
    const receptionists = JSON.parse(data);

    res.json(receptionists);
}

/*----------------------------------------
ADD RECEPTIONISTS
----------------------------------------*/
export const addReceptionist = (req, res) => {

    const newReceptionist = req.body;

    const data = fs.readFileSync(path, 'utf-8');
    const receptionists = JSON.parse(data);

    const newId =
        receptionists.length > 0
            ? Math.max(...receptionists.map(r => r.id)) + 1
            : 1;


    const receptionist = {
        id: newId,
        ...newReceptionist,
        createdAt: new Date().toISOString()
    }

    receptionists.push(receptionist);

    fs.writeFileSync(path, JSON.stringify(receptionists, null, 2));

    res.status(201).json({
        message: 'Réceptionniste ajouté',
        receptionist
    })

}

/*----------------------------------------
DELETE RECEPTIONIST
----------------------------------------*/
export const deleteReceptionist = (req, res) => {

    const id = Number(req.params.id)

    const data = fs.readFileSync(path, "utf-8")
    let receptionists = JSON.parse(data)

    receptionists = receptionists.filter(p => p.id !== id)

    fs.writeFileSync(path, JSON.stringify(receptionists, null, 2))

    res.json({
        message: "Réceptionniste supprimé"
    })
};


/*----------------------------------------
UPDATE RECEPTIONIST
----------------------------------------*/
export const updateReceptionist = (req, res) => {

    const id = Number(req.params.id)
    const updatedData = req.body

    const data = fs.readFileSync(path, "utf-8")
    const receptionists = JSON.parse(data)

    const index = receptionists.findIndex(p => p.id === id)

    if (index === -1) {
        return res.status(404).json({ message: "Réceptionniste non trouvé" })
    }

    receptionists[index] = {
        ...receptionists[index],
        ...updatedData
    }

    fs.writeFileSync(path, JSON.stringify(receptionists, null, 2))

    res.json({
        message: "Réceptionniste modifié",
        receptionist: receptionists[index]
    })
};