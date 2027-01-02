const express = require('express')
const router = express.Router()

const { getUsers , createNewUser , deleteUser , updateUser } = require ('../Controllers/userController')

router.route('/')
    .get(getUsers)
    .post(createNewUser)
    .patch(updateUser)
    .delete(deleteUser)

module.exports = router