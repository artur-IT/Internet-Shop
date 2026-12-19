import {Router} from 'express';
import {getHitProducts} from '../controllers/hitProducts.controller';

const router = Router();

router.get('/', getHitProducts);

export default router;
