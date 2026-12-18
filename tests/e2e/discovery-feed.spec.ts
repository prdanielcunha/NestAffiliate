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
 await expect(feed.locator('.archive-ads')).not.toHaveAttribute('open','');
 await feed.locator('.archive-ads > summary').click();
 await expect(feed.getByText('Kit fixture oficial',{exact:true})).toBeVisible();
 await expect(feed.getByText(/Nenhum anúncio recomendado/)).toBeVisible();
 await expect(feed.getByText(/alcance inferior a 1.000 pessoas/)).toBeVisible();
 await expect(feed.getByRole('link',{name:'Ver anúncio oficial'})).toHaveAttribute('href','https://www.facebook.com/ads/library/?id=123456');
 await feed.getByRole('button',{name:'Pesquisar oportunidades automaticamente'}).click();
 await expect(feed.getByRole('status')).toContainText('Token da Meta expirado');
 await expect(feed.locator('.archive-ads')).not.toHaveAttribute('open','');
 await feed.locator('.archive-ads > summary').click();
 await expect(feed.getByText('Kit fixture oficial',{exact:true})).toBeVisible();
 await expect(feed.getByText('Cómo planificar la semana en 15 minutos',{exact:true})).toBeVisible();
});
test('keeps source visible during comparison and prepares local prompt',async({page})=>{
 await page.route('**/api/v1/nestaffiliate/radar/search',async route=>{
 const {country}=route.request().postDataJSON();
 const es=country==='ES';
 await route.fulfill({json:{status:'QUERY_SUCCEEDED',rows:[{adId:es?'11':'12',queriedCountry:country,advertiser:es?'Uno':'Dois',creativeTitles:[es?'Recetas low carb para imprimir':'Receitas low carb para imprimir'],deliveryStart:'2026-01-01',observedAt:new Date().toISOString(),euReach:5000}]}});
 });
 await page.goto('/global/research');
 const feed=page.locator('.discovery-feed');
 await feed.getByLabel('Mercado de pesquisa').selectOption('ES');
 await feed.getByRole('button',{name:'Pesquisar oportunidades automaticamente'}).click();
 await expect(feed.getByText(/1 grupo/)).toBeVisible();
 if(await feed.locator('.archive-ads').count())await feed.locator('.archive-ads > summary').click();
 const panel=feed.locator('.compare-market').first();
 await panel.locator('summary').click();
 await panel.locator('select').selectOption('PT');
 await panel.getByRole('button',{name:'Buscar similares em Portugal'}).click();
 await expect(panel.getByRole('link',{name:/Receitas low carb para imprimir/})).toBeVisible();
 await expect(feed.getByRole('heading',{name:'Recetas low carb para imprimir'})).toBeVisible();
 await expect(panel.locator('textarea')).toHaveValue(/id=12/);
 await panel.getByRole('button',{name:'Copiar prompt para ChatGPT'}).click();
 await expect(panel.getByText(/Prompt copiado|Copie o texto selecionado/)).toBeVisible();
});
