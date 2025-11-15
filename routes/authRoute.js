const Router = require('express');
const router = Router();
const AuthController = require('../controllers/authController');

router.get('/signup',AuthController.fun_view_signup);
router.get('/login',AuthController.fun_view_login);
router.post('/signup',AuthController.fun_signup);
router.post('/login',AuthController.fun_login);
router.get('/logout',AuthController.fun_logout);

module.exports = router;