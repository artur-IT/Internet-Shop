import {Router} from 'express';
import {getSaleProducts} from '../controllers/saleProducts.controller';

const router = Router();

router.get('/', getSaleProducts);

export default router;
