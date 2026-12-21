import type {Request, Response} from 'express';
import {advices} from '../../prisma/seedAdvicePosts';

export function getAdvices(req: Request, res: Response) {
  const posts = advices;
  if (posts.length === 0) {
    res.status(404).json({error: "You don't have any advices"});
    return;
  }

  return res.json(posts);
}

export function getAdvicesBySlug(req: Request, res: Response) {
  const post = advices.filter(post => post.id == req.params.slug);

  if (post.length === 0) {
    res.status(404).json({error: "You don't have this post"});
    return;
  }

  return res.json(post);
}
