const userModel = require('../models/user')
const bcrypt = require('bcrypt')

exports.register = async (req, res) => {
  try {
    const { fullName, email, password, age, phoneNumber } = req.body;
    const existingEmail = await userModel.findOne({email: email.toLowerCase()});
    const existingphoneNumber = await userModel.findOne({phoneNumber: phoneNumber});

    if (existingEmail || existingphoneNumber) {
      return res.status(400).json({
        message: 'User already exist'
      })
    };
console.log("Plain password", password);

    const saltRound = await bcrypt.genSalt(10);
    console.log('saltRound', saltRound);
    const hashPassword = await bcrypt.hash(password, saltRound)
    console.log('hashPassword', hashPassword);
    

    const user = new userModel({
      fullName,
      email,
      password: hashPassword,
      age,
      phoneNumber
    });
    // await user.save();
    res.status(201).json({
      message:'Created successfully',
      data: user
    })
  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error: error.message
    })
  }
};

exports.getAll = async (req, res)=>{
try {
  const data = await userModel.find()
  res.status(200).json({
    message: "Find all students below",
    data: data
  })

} catch (error) {
  res.status(500).json({
    message: "Internal server error",
    error: error.message
  })
}
}