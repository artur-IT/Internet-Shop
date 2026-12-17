import type {Request, Response} from 'express';
import {categories} from '../../prisma/seed2';

export function getPromoProducts(req: Request, res: Response) {
  const productsPromo = categories
    // .flatMap(category =>
    //   category.subcategories.flatMap(subcategory => subcategory.products),
    // )
    .flatMap(category =>
      category.subcategories.flatMap(subcategory =>
        subcategory.products.map(product => ({
          ...product,
          category: {
            name: category.name,
            slug: category.slug,
          },
          subcategory: {
            name: subcategory.name,
            slug: subcategory.slug,
          },
        })),
      ),
    )
    .filter(product => product.isPromo === true);

  if (productsPromo.length === 0) {
    res.status(404).json({error: "You don't have any products"});
    return;
  }

  return res.json(productsPromo);
}
