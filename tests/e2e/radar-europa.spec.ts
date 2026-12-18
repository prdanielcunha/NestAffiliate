import {expect,test} from '@playwright/test';
test('Radar Europa supports honest empty state and manual evidence workflow',async({page})=>{
 await page.goto('/radar-europa');
 await expect(page.getByRole('heading',{name:'Evidências e validação',exact:true})).toBeVisible();
 await expect(page.getByText('Nenhuma oferta registrada.',{exact:false})).toBeVisible();
 await expect(page.getByRole('link',{name:'Pesquisar na Meta'})).toHaveAttribute('href',/country=ES/);
 await page.getByLabel('Mercado',{exact:true}).selectOption('FR');
 await expect(page.getByRole('link',{name:'Pesquisar na Meta'})).toHaveAttribute('href',/country=FR/);
 await expect(page.getByRole('link',{name:'Investigar Portugal'})).toHaveAttribute('href',/country=PT/);
 await page.getByLabel('ID do anúncio').fill('12345');
 await page.getByLabel('Nome da oferta').fill('Fixture test-only');
 await page.getByLabel('Anunciante',{exact:true}).fill('Synthetic');
 await page.getByRole('button',{name:'Registrar observação em FR'}).click();
 await page.getByRole('button',{name:/Fixture test-only/}).click();
 await expect(page.getByText('Requer investigação',{exact:false})).toBeVisible();
 await expect(page.getByText('alcance UE indisponível',{exact:false})).toBeVisible();
 const size=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
 expect(size.scroll).toBeLessThanOrEqual(size.client+1);
});
test('Radar Europa API test distinguishes missing configuration from success',async({page})=>{
 await page.route('**/api/v1/nestaffiliate/radar/integration/test',route=>route.fulfill({status:424,json:{error:'META_NOT_CONFIGURED'}}));
 await page.goto('/radar-europa');
 await page.getByRole('button',{name:'Testar API no mercado selecionado'}).click();
 await expect(page.getByText('Não configurada',{exact:true}).first()).toBeVisible();
 await expect(page.getByText(/Consulta real bem-sucedida/)).toHaveCount(0);
});
