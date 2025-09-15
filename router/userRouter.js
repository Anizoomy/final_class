const router = require('express').Router()
const upload = require('../middleware/multer')

const {register} = require('../controllers/userController')

router.post("/register", upload.single("profilePicture"), register)


module.exports = router