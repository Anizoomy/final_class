const router = require('express').Router()
const upload = require('../middleware/multer')

const {register,getAll} = require('../controllers/userController')

router.post("/register", upload.single("profilePicture"), register)
router.get("/register",getAll);


module.exports = router