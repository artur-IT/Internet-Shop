import {Router} from 'express';
import {getPromoProducts} from '../controllers/promoProducts.controller';

const router = Router();

router.get('/', getPromoProducts);

export default router;
