import { expect, test } from '@playwright/test';

test('trip example splits all selected costs within the group limits', async ({ page }) => {
  await page.goto('/gestion-finanzas-personales');
  await page.getByRole('button', { name: 'Solo necesarias' }).click();
  await page.getByRole('link', { name: 'Repartir el viaje' }).click();
  const ticket = page.locator('#grupos');
  const result = ticket.locator('output strong');
  await expect(result).toHaveText('129 €');
  const plus = ticket.getByRole('button', { name: 'Una persona más' });
  const minus = ticket.getByRole('button', { name: 'Una persona menos' });
  await plus.click();
  await expect(result).toHaveText('103,20 €');
  await plus.click();
  await expect(plus).toBeDisabled();
  await expect(result).toHaveText('86 €');
  await ticket.getByRole('checkbox').uncheck();
  await expect(result).toHaveText('70 €');
  for (let i = 0; i < 4; i++) await minus.click();
  await expect(minus).toBeDisabled();
  await expect(result).toHaveText('210 €');
});

test('filtering guides and opening a section also works without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto('/en/blog');
  const posts = page.locator('.yc-blog-card:visible');
  await expect(posts).toHaveCount(6);
  await page.locator('label').filter({ hasText: 'Savings' }).click();
  await expect(posts).toHaveCount(1);
  await expect(posts.first()).toHaveAttribute('href', '/en/blog/ahorrar-objetivos-practica');
  await page.locator('label').filter({ hasText: 'Accounts' }).click();
  await expect(posts).toHaveCount(2);
  await posts.first().click();
  await page.locator('.yc-toc summary').click();
  await page.locator('.yc-toc a').first().click();
  await expect(page).toHaveURL(/#s1$/);
  await expect(page.locator('#s1')).toBeInViewport();
  await page.close();
});

test('the help guide and group example keep the selected language', async ({ page }) => {
  await page.goto('/en/contacto');
  await page.getByRole('button', { name: 'Essential only' }).click();
  await page.getByRole('link', { name: 'Read FAQs' }).click();
  await page.locator('summary').filter({ hasText: 'paid me back' }).click();
  await page.getByRole('link', { name: 'See shared expenses' }).click();
  await expect(page).toHaveURL(/\/en\/gastos-compartidos$/);
  await expect(page.locator('header a[aria-current="location"]')).toHaveAttribute('href', '/en/gestion-finanzas-personales');
  await page.getByRole('link', { name: 'Split the bill', exact: true }).click();
  await expect(page).toHaveURL(/\/en\/?#cena$/);
  await expect(page.locator('#demo output')).toContainText('€30.00');
});

test('only the free plan links to signup and support keeps the selected subject', async ({ page }) => {
  await page.goto('/precios');
  await page.getByRole('button', { name: 'Solo necesarias' }).click();
  const links = page.locator('.yc-pricing-grid a');
  await expect(links).toHaveCount(1);
  await expect(links).toHaveAttribute('href', 'https://app.yocontrolo.net/');
  await page.goto('/contacto#escribir');
  const address = await page.locator('#escribir a').nth(1).getAttribute('href');
  expect(decodeURIComponent(address!)).toBe('mailto:soporte@yocontrolo.net?subject=He encontrado un error en YoControlo');
});
