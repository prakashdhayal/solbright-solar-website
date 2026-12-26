/** The enquiry list, the filters and the two forms. WhatsApp is never opened: window.open is recorded instead. */
import type { Page } from '@playwright/test';
import { FACTS } from './support/site';
import { expect, open, test } from './support/test';

const HOME = `${FACTS.base}/`;
const PANELS = `${FACTS.base}/materials/solar-panels/`;

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    (window as any).opened = [];
    window.open = ((url: string) => { (window as any).opened.push(String(url)); return null; }) as typeof window.open;
  });
});
const sent = async (page: Page) => (await page.evaluate(() => (window as any).opened as string[])).map((u) => new URL(u).searchParams.get('text'));

test('the list: add, quantity, total, kept across pages, sent', async ({ page }) => {
  await open(page, PANELS);
  await page.getByRole('button', { name: 'Add to list: TOPCon bifacial, 144 cell, Non-DCR, 575–590 W' }).click();
  const list = page.getByRole('dialog');
  await list.getByRole('spinbutton').fill('100');
  await expect(list.locator('[data-total]')).toHaveText('About 57.5 kW of panels');
  await page.keyboard.press('Escape');
  await expect(list).toBeHidden();

  await open(page, `${FACTS.base}/materials/inverters/`);
  await page.locator('[data-add=inv-on-10]').click();
  await expect(list.locator('[data-rows] li')).toHaveCount(2);

  await list.getByRole('button', { name: /today/ }).click();
  expect(await sent(page), 'nothing is sent without a name and mobile').toEqual([]);
  await list.getByLabel('Your name').fill('Test Buyer');
  await list.getByLabel('Mobile number').fill('12345');
  await list.getByLabel('Deliver to').fill('Testpur');
  await list.getByRole('button', { name: /today/ }).click();
  expect(await sent(page), 'a bad mobile is refused').toEqual([]);
  await list.getByLabel('Mobile number').fill('+91 90000 00000');
  await list.getByRole('button', { name: /today/ }).click();
  const [text] = await sent(page);
  expect(text).toContain('1. TOPCon bifacial, 144 cell, Non-DCR, 575–590 W: 100 panels\n2. On-grid string inverter, Three phase, 10 kW: 1 units\nAbout 57.5 kW of panels');
  expect(text).toContain('Mobile: 9000000000');

  await list.getByRole('button', { name: /^Remove TOPCon/ }).click();
  await list.getByRole('button', { name: /^Remove On-grid/ }).click();
  await expect(list.getByText('Nothing here yet')).toBeVisible();
});

test('the panel filters', async ({ page }) => {
  await open(page, PANELS);
  const rows = page.locator('.specs tbody tr:visible');
  const all = await rows.count();
  await page.getByRole('radio', { name: 'DCR', exact: true }).check();
  const dcr = await rows.count();
  expect(dcr).toBeGreaterThan(0);
  expect(dcr).toBeLessThan(all);
  await expect(page.locator('#shown')).toHaveText(`${dcr} panels`);
  await page.getByRole('radio', { name: 'Non-DCR' }).check();
  await page.getByRole('radio', { name: 'Polycrystalline' }).check();
  await expect(page.locator('#none')).toBeVisible();
});

test('the installation form writes its message', async ({ page }) => {
  await open(page, HOME);
  const form = page.locator('#install-form');
  await form.getByLabel('Your name').fill('Test Owner');
  await form.getByLabel('Mobile number').fill('09000000000');
  await form.getByLabel('Town or village').fill('Testpur');
  await form.getByLabel('Solar for').selectOption('Farm');
  await form.getByRole('button').click();
  expect((await sent(page))[0]).toBe('Installation enquiry from the website\nName: Test Owner\nMobile: 9000000000\nTown: Testpur\nFor: Farm');
});

test('the phone menu opens, and closes on a link', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 });
  await open(page, HOME);
  await page.getByText('Menu', { exact: true }).click();
  await page.getByRole('navigation', { name: 'Menu' }).getByRole('link', { name: 'Branches' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Our branches' })).toBeVisible();
  await expect(page.locator('details.menu')).not.toHaveAttribute('open');
});
