import {Router} from 'express';
import {getDocumentBySlug} from '../controllers/documents.controller';

const router = Router();

router.get('/:slug', getDocumentBySlug);

export default router;
