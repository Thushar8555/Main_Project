
const express = require('express')
const userController = require('../Controller/userController')
const propertyController = require('../Controller/propertyController')
const jwtMiddleware = require('../Middleware/jwtMiddleware')
const multerMiddleware = require('../Middleware/multerMiddleware')
const adminMiddleware = require('../Middleware/adminMiddleware')
const router = express.Router()



// register
router.post('/register', userController.registerController)

// login
router.post('/login', userController.loginController)

// google-login
router.post('/google-login', userController.googleLoginController)

// add-property 
router.post('/user/add-property', jwtMiddleware, multerMiddleware.array('uploadImg', 4), propertyController.addPropertyController)

//home-property
router.get('/home-property', propertyController.getHomePropertyController)

//getAllUserProperty
router.get('/all-property', jwtMiddleware, propertyController.getAllUserPropertyController)

//Define the route for fetching a single property
router.get('/view-property/:id', propertyController.getAProperty);

//logind user property profile
router.get('/get-my-properties', jwtMiddleware, propertyController.getMyPropertiesController);

//delete property
router.delete('/delete-property/:id', jwtMiddleware, propertyController.deletePropertyController);


router.put('/edit-property/:id', jwtMiddleware, multerMiddleware.array('uploadImg', 4), propertyController.editPropertyController);

router.put('/update-profile', jwtMiddleware, multerMiddleware.single("picture"), userController.updateProfileController)


router.get('/admin/pending-properties', jwtMiddleware, adminMiddleware, propertyController.getPendingPropertiesController);

router.put('/admin/property-status/:id', jwtMiddleware, adminMiddleware, propertyController.updatePropertyStatusController);

router.get('/admin/approved-properties', jwtMiddleware, adminMiddleware, propertyController.getApprovedPropertiesController);

router.delete('/admin/delete-property/:id', jwtMiddleware, adminMiddleware, propertyController.adminDeletePropertyController);

module.exports = router