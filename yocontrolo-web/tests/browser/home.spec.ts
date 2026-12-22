import { expect, test } from '@playwright/test';

test('Dani’s three examples use the figures from the reels and remember changes', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Solo necesarias' }).click();
  await page.getByRole('link', { name: 'Ver cómo funciona' }).click();
  await expect(page).toHaveURL(/#demo$/);
  const control = page.getByRole('slider');
  const bill = page.locator('#demo output');
  await control.press('End');
  await expect(bill).toHaveText(/191,52\s*€/);
  await page.getByRole('button', { name: 'A plazos' }).click();
  await control.press('Home');
  await expect(bill).toHaveText(/600,00\s*€/);
  await control.press('ArrowRight');
  await expect(bill).toHaveText(/550,00\s*€/);
  await control.press('End');
  await expect(bill).toHaveText(/0,00\s*€/);
  await page.getByRole('button', { name: 'Cena en grupo' }).click();
  await expect(bill).toHaveText(/30,00\s*€/);
  await control.press('ArrowRight');
  await expect(bill).toHaveText(/40,00\s*€/);
  await page.getByRole('button', { name: 'Suscripción' }).click();
  await expect(control).toHaveValue('48');
  await expect(bill).toHaveText(/191,52\s*€/);
});

test('the language switch keeps the demo anchor and active home link', async ({ page }) => {
  await page.goto('/#demo');
  await page.getByRole('button', { name: 'Solo necesarias' }).click();
  await expect(page.locator('header a[aria-current="page"]')).toHaveText('Inicio');
  await page.getByRole('button', { name: /Seleccionar idioma/ }).click();
  await page.getByRole('menuitemradio', { name: /English/ }).click();
  await expect(page).toHaveURL(/\/en#demo$/);
  await expect(page.locator('header a[aria-current="page"]')).toHaveText('Home');
  await expect(page.locator('#demo output')).toContainText('€47.88');
  await page.getByRole('button', { name: 'Instalments' }).click();
  await expect(page.locator('#demo output')).toContainText('€450.00');
});

test('landing page is readable and linked without client JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('¿Dónde se va tu dinero?');
  await expect(page.locator('.yc-lead a').first()).toHaveAttribute('href', 'https://app.yocontrolo.net/');
  await expect(page.locator('main a[href="/gestion-finanzas-personales"]')).toBeVisible();
  await expect(page.locator('main video, main iframe')).toHaveCount(0);
  await page.close();
});

test('links from reels open the matching example and survive refresh', async ({ page }) => {
  await page.goto('/#plazos');
  await page.getByRole('button', { name: 'Solo necesarias' }).click();
  await expect(page.getByRole('button', { name: 'A plazos' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#demo output')).toContainText('450,00');
  await page.getByRole('button', { name: 'Cena en grupo' }).click();
  await expect(page).toHaveURL(/#cena$/);
  await page.reload();
  await expect(page.getByRole('slider')).toBeInViewport();
  await expect(page.locator('#demo output')).toContainText('30,00');
});
