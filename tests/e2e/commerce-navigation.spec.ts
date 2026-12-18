import {expect,test} from '@playwright/test';
test('NestCommerce isolates operation navigation and preserves legacy URLs',async({page})=>{
 await page.goto('/');
 await expect(page.getByRole('heading',{name:'Radar Global',exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'NestAffiliate',exact:true})).toBeVisible();
 await page.locator('.commerce-global').click();
 await expect(page).toHaveURL(/\/global$/);
 await expect(page.getByRole('heading',{name:'Radar Global',exact:true})).toBeVisible();
 await expect(page.locator('.commerce-shell')).toHaveAttribute('data-module','global');
 await expect(page.locator('nav a[href="/affiliate/radar"]')).toHaveCount(0);
 await page.locator('.commerce-global-tools a[href="/global/research"]').click();
 await expect(page.getByRole('heading',{name:'Mineração global'})).toBeVisible();
 await page.locator('.commerce-context').click();
 await page.locator('.commerce-affiliate').click();
 await expect(page).toHaveURL(/\/affiliate$/);
 await expect(page.locator('.commerce-shell')).toHaveAttribute('data-module','affiliate');
 await expect(page.locator('nav a[href="/global/research"]')).toHaveCount(0);
 await page.goto('/radar?history=1');
 await expect(page).toHaveURL(/\/affiliate\/radar\?history=1/);
 await page.goto('/radar-europa');
 await expect(page).toHaveURL(/\/global\/evidence$/);
});
test('central fits mobile and desktop, with persistent light and dark modes',async({page})=>{
 await page.goto('/');
 for(const width of [360,390,768,1280,1440]){
  await page.setViewportSize({width,height:850});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
 }
 await page.getByRole('button',{name:'Theme'}).click();
 const theme=await page.locator('html').getAttribute('data-theme');
 await page.reload();
 await expect(page.locator('html')).toHaveAttribute('data-theme',theme!);
});
test('Radar highlights seasonal windows and traceable hypotheses',async({page})=>{
 await page.goto('/global');
 await expect(page.locator('.timeline')).toBeVisible();
 await expect(page.locator('.rank').first()).toBeVisible();
 for(const width of [360,390,1440]){
  await page.setViewportSize({width,height:844});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
 }
 await page.locator('.timeline').click();
 await expect(page).toHaveURL(/\/global\/calendar$/);
 await page.goto('/global/research');
 await page.getByRole('button',{name:/Usar termo na mineração/}).first().click();
 await expect(page.locator('.discovery-controls input').first()).not.toHaveValue('');
});
test('Radar passes a product and source country to mining',async({page})=>{
 await page.goto('/global');
 await page.getByRole('link',{name:/Ver anúncios e minerar/}).first().click();
 await expect(page.locator('.discovery-controls input').first()).not.toHaveValue('');
 await expect(page.locator('.discovery-controls select').last()).not.toHaveValue('ALL');
});
