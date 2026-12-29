import type {Request, Response} from 'express';
import {documents} from '../../prisma/seedDocuments';

export function getDocumentBySlug(req: Request, res: Response) {
  if (documents.length === 0) {
    res.status(404).json({error: "You don't have this document"});
    return;
  }
  const doc = documents.find(doc => doc.slug == req.params.slug);

  return res.json(doc);
}
