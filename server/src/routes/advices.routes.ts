import {Router} from 'express';
import {getAdvices, getAdvicesBySlug} from '../controllers/advices.controller';

const router = Router();

router.get('/', getAdvices);
router.get('/:slug', getAdvicesBySlug);

export default router;
