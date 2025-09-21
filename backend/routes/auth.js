const express = require('express');
const UserController = require('../controllers/UserController');    
const router = express.Router();

router.get('/signup', UserController.signup_get);
router.post('/signup', UserController.signup_post); 
router.get('/login', UserController.login_get);
router.post('/login', UserController.login_post); 
router.get('/logout', UserController.logout_get);

module.exports = router;