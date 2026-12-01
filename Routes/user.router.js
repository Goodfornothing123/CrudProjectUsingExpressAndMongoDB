const express=require("express")
const router=express.Router()
const userController=require('../controller/users.controller')

router.get('/',userController.displayAllContacts)

router.get('/add-student',userController.displayForm)

router.post('/add-student',userController.saveData)

router.get('/show-student/:id',userController.displaySingleData)

router.get('/update-student/:id',userController.updatePage)

router.post('/update-student/:id', userController.updateData)

router.get('/delete-student/:id', userController.deleteData)

module.exports=router