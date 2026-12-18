import {expect,test} from '@playwright/test';
test('Radar opens with public references, scans official API with one click and preserves references when token expires',async({page})=>{
 let requests=0;
 await page.route('**/api/v1/nestaffiliate/radar/search',async route=>{
  requests++;const body=route.request().postDataJSON();expect(body.country).toBe('ES');
  if(requests>1)return route.fulfill({status:424,json:{error:'META_TOKEN_INVALID_OR_EXPIRED'}});
  return route.fulfill({status:200,json:{status:'QUERY_SUCCEEDED',rows:[{adId:'123456',queriedCountry:'ES',advertiser:'Fixture seller',creativeTitles:['Kit fixture oficial'],deliveryStart:'2026-11-01',observedAt:'2026-12-17T00:00:00Z',euReach:512}]}});
 });
 await page.goto('/radar-europa');
 const feed=page.getByRole('region',{name:'Radar de oportunidades'});
 await expect(feed.getByText('Cómo planificar la semana en 15 minutos',{exact:true})).toBeVisible();
 await feed.getByLabel('Mercado de pesquisa').selectOption('ES');
 await feed.getByRole('button',{name:'Pesquisar oportunidades automaticamente'}).click();
 await expect(feed.getByText('Kit fixture oficial',{exact:true})).toBeVisible();
 await expect(feed.getByText(/Nenhum anúncio recomendado/)).toBeVisible();
 await expect(feed.getByText(/alcance inferior a 1.000 pessoas/)).toBeVisible();
 await expect(feed.getByRole('link',{name:'Ver anúncio oficial'})).toHaveAttribute('href','https://www.facebook.com/ads/library/?id=123456');
 await feed.getByRole('button',{name:'Pesquisar oportunidades automaticamente'}).click();
 await expect(feed.getByRole('status')).toContainText('Token da Meta expirado');
 await expect(feed.getByText('Kit fixture oficial',{exact:true})).toBeVisible();
 await expect(feed.getByText('Cómo planificar la semana en 15 minutos',{exact:true})).toBeVisible();
});
