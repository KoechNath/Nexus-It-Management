import { expect, test } from '@playwright/test';

test('dashboard navigation, CRUD workflows, persistence, and responsive navigation', async ({ page }) => {
  test.setTimeout(120_000);
  const consoleErrors: string[] = [];
  page.on('console', message => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', error => consoleErrors.push(error.message));

  await page.goto('/');
  await expect(page.getByRole('heading', { name: /good morning/i })).toBeVisible();

  await page.getByRole('button', { name: 'Support tickets' }).click();
  await page.getByRole('button', { name: 'New ticket' }).click();
  await page.getByLabel('Request title').fill('Audit test: VPN access');
  await page.getByLabel('Requester').fill('Audit User');
  await page.getByLabel('Priority').selectOption('High');
  await page.getByRole('button', { name: 'Create ticket', exact: true }).last().click();
  await expect(page.getByText('Audit test: VPN access')).toBeVisible();
  await page.getByText('Audit test: VPN access').click();
  await page.getByRole('button', { name: 'Edit ticket' }).click();
  await page.getByLabel('Status').selectOption('In Progress');
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByText('Audit test: VPN access')).toBeVisible();
  await expect(page.getByText('In Progress').first()).toBeVisible();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('nexus-data') || '{}').tickets.some((ticket: { title: string }) => ticket.title === 'Audit test: VPN access'))).toBeTruthy();

  await page.reload();
  await page.getByRole('button', { name: 'Support tickets' }).click();
  await page.getByRole('combobox').nth(0).selectOption('High');
  await page.getByRole('combobox').nth(1).selectOption('In Progress');
  await expect(page.getByText('Audit test: VPN access')).toBeVisible();
  await page.getByRole('button', { name: 'Reset' }).click();
  const ticketRow = page.getByRole('row').filter({ hasText: 'Audit test: VPN access' });
  await ticketRow.getByRole('button', { name: /Actions for TKT-/ }).click({ force: true });
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button', { name: 'Delete ticket' }).click();
  await expect(page.getByText('Audit test: VPN access')).toHaveCount(0);

  await page.getByRole('button', { name: 'Assets' }).click();
  await page.getByRole('button', { name: 'Register asset' }).click();
  await page.getByLabel('Equipment name').fill('Audit test monitor');
  await page.getByLabel('Equipment type').selectOption('Monitor');
  await page.getByLabel('Serial number').fill('AUDIT-001');
  await page.getByLabel('Warranty expires').fill('Dec 2028');
  await page.getByRole('button', { name: 'Register asset', exact: true }).last().click();
  await expect(page.getByText('Equipment registered')).toBeVisible();
  await expect(page.getByText('Audit test monitor')).toBeVisible();
  const assetRow = page.getByRole('row').filter({ hasText: 'Audit test monitor' });
  await assetRow.getByRole('button', { name: 'Edit Audit test monitor' }).click();
  await page.getByLabel('Equipment name').fill('Audit test monitor edited');
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByText('Audit test monitor edited')).toBeVisible();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('nexus-data') || '{}').assets.some((asset: { name: string }) => asset.name === 'Audit test monitor edited'))).toBeTruthy();
  await page.reload();
  await page.getByRole('button', { name: 'Assets' }).click();
  await expect(page.getByText('Audit test monitor edited')).toBeVisible();
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('row').filter({ hasText: 'Audit test monitor edited' }).getByRole('button', { name: 'Delete Audit test monitor edited' }).click();
  await expect(page.getByText('Audit test monitor edited')).toHaveCount(0);

  await page.getByRole('button', { name: 'People' }).click();
  await page.getByRole('button', { name: 'Add employee' }).click();
  await page.getByLabel('Full name').fill('Audit Employee');
  await page.getByLabel('Work email').fill('audit.employee@nexus.co');
  await page.getByLabel('Department').fill('IT');
  await page.getByLabel('Job title').fill('Audit specialist');
  await page.getByRole('button', { name: 'Add employee', exact: true }).last().click();
  await expect(page.getByText('Audit Employee')).toBeVisible();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('nexus-data') || '{}').employees.some((employee: { name: string }) => employee.name === 'Audit Employee'))).toBeTruthy();
  await page.getByText('Audit Employee', { exact: true }).click();
  await page.getByRole('button', { name: 'Edit profile' }).click();
  await page.getByLabel('Full name').fill('Audit Employee Updated');
  await page.getByLabel('Work email').fill('audit.updated@nexus.co');
  await page.getByLabel('Job title').fill('Senior specialist');
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByText('Audit Employee Updated', { exact: true })).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: 'People' }).click();
  await expect(page.getByText('Audit Employee Updated', { exact: true })).toBeVisible();
  await page.getByText('Audit Employee Updated', { exact: true }).click();
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button', { name: 'Delete employee' }).click();
  await expect(page.getByText('Audit Employee Updated')).toHaveCount(0);

  await page.getByRole('button', { name: 'Reports' }).click();
  await expect(page.getByRole('heading', { name: 'Monthly ticket performance' })).toBeVisible();
  const downloadEvent = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export report' }).click();
  expect((await downloadEvent).suggestedFilename()).toBe('nexus-it-tickets.csv');

  await page.getByRole('button', { name: 'Knowledge base' }).click();
  await expect(page.getByRole('heading', { name: 'How can we help?' })).toBeVisible();
  await page.getByPlaceholder('Search the knowledge base…').fill('VPN');
  await page.getByRole('button', { name: /Connecting to the company VPN/ }).click();
  await expect(page.getByText(/approved VPN client/)).toBeVisible();
  await page.getByRole('button', { name: 'New article' }).click();
  await page.getByLabel('Article title').fill('Audit test guide');
  await page.getByLabel('Category').fill('Audit');
  await page.getByLabel('Summary').fill('A short guide created during the application audit.');
  await page.getByLabel('Article content').fill('These detailed steps verify article creation and local persistence in the NEXUS IT workspace.');
  await page.getByRole('button', { name: 'Publish article' }).click();
  await page.getByPlaceholder('Search the knowledge base…').fill('');
  await expect(page.getByText('Audit test guide')).toBeVisible();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('nexus-articles') || '[]').some((article: { title: string }) => article.title === 'Audit test guide'))).toBeTruthy();

  await page.getByRole('button', { name: 'Settings' }).click();
  await expect(page.getByRole('heading', { name: 'Profile information' })).toBeVisible();
  await page.getByLabel('Full name').fill('Alex Audit');
  await page.getByLabel('Work email').fill('alex.audit@nexus.co');
  await page.getByRole('button', { name: 'Save profile' }).click();
  await page.getByRole('switch', { name: 'Dark mode' }).click();
  await expect(page.getByRole('switch', { name: 'Dark mode' })).toHaveAttribute('aria-checked', 'true');
  await page.reload();
  await page.getByRole('button', { name: 'Settings' }).click();
  await expect(page.getByLabel('Full name')).toHaveValue('Alex Audit');
  await expect(page.getByRole('switch', { name: 'Dark mode' })).toHaveAttribute('aria-checked', 'true');
  await page.getByRole('button', { name: 'Knowledge base' }).click();
  await expect(page.getByText('Audit test guide')).toBeVisible();

  for (const width of [390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(250);
    const layout = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      offenders: Array.from(document.querySelectorAll<HTMLElement>('body *'))
        .map(element => ({ element: element.tagName, className: String(element.className).slice(0, 100), right: Math.round(element.getBoundingClientRect().right), width: Math.round(element.getBoundingClientRect().width) }))
        .filter(element => element.right > window.innerWidth + 1 && element.width > 0)
        .slice(0, 5),
    }));
    expect(layout.scrollWidth <= width, `horizontal overflow at ${width}px: ${JSON.stringify(layout)}`).toBeTruthy();
    if (width < 1024) {
      await expect(page.getByRole('button', { name: 'Open navigation' })).toBeVisible();
      await page.getByRole('button', { name: 'Open navigation' }).click();
      const supportNavigationLink = page.getByRole('navigation').getByRole('button', { name: /Support tickets/ });
      await expect(supportNavigationLink).toBeVisible();
      await supportNavigationLink.click();
    } else {
      await expect(page.getByRole('button', { name: 'Open navigation' })).toBeHidden();
    }
  }
  expect((await page.request.get('/audit-route-does-not-exist')).status()).toBe(404);
  expect(await page.locator('img[src]').count()).toBe(0);
  expect(consoleErrors).toEqual([]);
});
