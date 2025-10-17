const Employee = require("../models/Employee");

exports.getEmployees = async(req , res) => {
    try{
        const employees = await Employee.find();
        res.json(employees);

    }

    catch(err){
        res.status(500).json({ message : err.message});
    }
};



exports.addEmployee = async (req,res) => {
    const { name, email, position}= req.body;
    const employee = new Employee ({ name, email, position});


try{
    const newEmployee = await employee.save();
    res.status(201).send(newEmployee);
}

catch(err){
    res.status(400).json({ message : err.message});
}
}




