import { GAME_REGISTRY } from '@motuplay/game-sdk';
export function GET() {
  const paths=['','about/','contact/','parents/','guides/','guides/tiny-wheels/','privacy/','terms/','cookies/',
    ...new Set(GAME_REGISTRY.map(g=>'category/'+g.category+'/')),
    ...GAME_REGISTRY.map(g=>'games/'+g.slug+'/')];
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>https://motuplay.com/'+p+'</loc></url>').join('\n')+'</urlset>',{headers:{'Content-Type':'application/xml'}});
}
