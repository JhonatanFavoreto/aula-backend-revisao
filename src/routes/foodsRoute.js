import express from 'express';
import * as controller from '../controllers/foodsController.js';

const router = express.Router();

router.post('/foods', controller.create);
router.get('/foods', controller.getAll);
router.get('/foods/name/:name', controller.getByName);
router.get('/foods/id/:id', controller.getById);
router.get('/foods/category/:category', controller.getByCategory);
router.get('/foods/price/', controller.listPrice);
router.get('/foods/available/:available', controller.availableFoods);
router.put('/foods/:id', controller.update);
router.delete('/foods/:id', controller.remove);
export default router;