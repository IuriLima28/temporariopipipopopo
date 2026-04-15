const database = require('../config/database')
const Patient = require('../models/patient')

class PatientController{
    static async index(req, res){
        let patients = await Patient.findAll();

        res.send(JSON.stringify(patients)); 
    }

    static async show(req, res){
    const {id} = req.params;
    let patient = await Patient.findAll();



        let code = (patient.length == 0) ? 404 : 200
        res.send(JSON.stringify(patient))
    }

}



module.exports = PatientController;