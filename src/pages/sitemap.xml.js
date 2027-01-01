import {products} from '../lib/shop.js';
export const GET=({site})=>new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/',...products.map(p=>`/products/${p.slug}/`)].map(u=>`<url><loc>${new URL(u,site).href}</loc></url>`).join('')}</urlset>`,{headers:{'Content-Type':'application/xml'}});
