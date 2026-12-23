// Tests for the standard minute value tool. Run with: npm test
const { test, expect, open, reload, saved, download, fileMenu, commonTests } = require('./helpers');

const KEY = 'smv-study-v1';
const tab = (page, name) => page.getByRole('button', { name, exact: true }).first().click();

commonTests({ tabs: ['Guide', 'Calculate', 'Track', 'Reference', 'Summary', 'Run a study'], tab, key: KEY });

const field = (page, name) => page.getByLabel(name, { exact: true });

test('the first visit opens on the worked example', async ({ page }) => {
  await open(page);
  await expect(field(page, 'Product')).toHaveValue('Door panel');
  await expect(page.getByText('Example data', { exact: false }).first()).toBeVisible();
});

test('the calculator works out basic time and SMV', async ({ page }) => {
  await open(page);
  await tab(page, 'Calculate');
  await page.getByLabel('Observed time').first().fill('2');
  await page.getByLabel('Worker rating').fill('110');
  await page.getByLabel('Allowance').first().fill('10');
  // 2 min at a 110 rating is 2.2 min basic; 10% allowance makes 2.42.
  await expect(page.getByText('2.200 min').first()).toBeVisible();
  await expect(page.getByText('2.420 min').first()).toBeVisible();
});

test('the whole height of the rating slider can be tapped', async ({ page }) => {
  await open(page, { width: 390 });
  await tab(page, 'Calculate');
  const slider = page.getByLabel('Worker rating');
  const before = await slider.inputValue();
  const box = await slider.boundingBox();
  await slider.click({ position: { x: box.width * 0.2, y: 6 } });
  await expect(slider).not.toHaveValue(before);
});

test('a study is saved and is still there after a reload', async ({ page }) => {
  await open(page);
  await field(page, 'Product').fill('Test bracket');
  await expect.poll(async () => (await saved(page, KEY)).mdProduct).toBe('Test bracket');
  await reload(page);
  await expect(field(page, 'Product')).toHaveValue('Test bracket');
});

test('a backup can be cleared and loaded back', async ({ page }) => {
  await open(page);
  await field(page, 'Product').fill('Backup bracket');
  const file = await download(page, () => fileMenu(page, '#fmBackup'));
  await page.evaluate((k) => localStorage.removeItem(k), KEY);
  await reload(page);
  await expect(field(page, 'Product')).toHaveValue('Door panel');
  await page.setInputFiles('#fmFile', { name: file.name, mimeType: 'application/json', buffer: Buffer.from(file.text) });
  await expect(field(page, 'Product')).toHaveValue('Backup bracket');
});

test('a changed study is written to the change log', async ({ page }) => {
  await open(page);
  await field(page, 'Product').fill('Log bracket');
  await expect.poll(async () => (await saved(page, KEY)).mdProduct).toBe('Log bracket');
  // Edits are grouped for 15 seconds, and leaving the page writes them at once.
  await reload(page);
  await page.locator('#rmLogBox summary').click();
  await expect(page.locator('#rmLogBox')).toContainText('"Log bracket"');
});
