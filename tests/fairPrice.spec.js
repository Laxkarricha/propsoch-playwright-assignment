import { test, expect } from '@playwright/test';

test.describe('Fair Price Calculator Test Suite', () => {

  test('Test 1 - Search and Navigate to Project', async ({ page }) => {

    await page.goto('https://www.propsoch.com/fair-price-calculator');

    // Click on "Select a Property"
    const selectBtn = page.getByRole('button', {name: 'Select a Property'});
    await expect(selectBtn).toBeVisible();
    await selectBtn.click();

    // Verify Search Box opens
    await expect(page.getByRole('dialog')).toBeVisible();

    // Verify property suggestions are displayed
    await page.getByPlaceholder('Search').fill('Prestige Somerville');
    await page.getByRole('option').first().click();
    
    // Verify user navigates to the property page
    await expect(page).toHaveURL(/\/fair-price-calculator\/.+/);

    // Verify Property name
    const projectName = page.locator('h1');
    await expect(projectName).toBeVisible();
    const name = await projectName.textContent();
    console.log(name);

   // Verify project price
    const price = page.getByText('Current Price').first();
    await expect(price).toBeVisible();
    const priceText = await price.textContent();
    console.log(priceText);

    // Taking Screenshot
    await page.screenshot({
    path: `screenshots/test1-search-and-navigate.png`,
    fullPage: true
    });  
    await page.waitForTimeout(3000);
  });


 test('Test 2 - Verify Composite Score and Comparable Properties', async ({ page }) => {
  await page.goto('https://www.propsoch.com/fair-price-calculator/prestige-somerville/202');

  // Verify Score and Comparables
  const compositeScore = page.locator('.recharts-surface').first();
  await expect(compositeScore).toBeVisible();

 // Verify first comparable property name
  const comparableProjects = page.getByRole('heading', { level: 3 });
  await expect(comparableProjects.first()).toBeVisible();

 // Verify first comparable property price
  const comparablePrice = page.getByText(/₹.*psft\./).nth(1);
  await expect(comparablePrice).toBeVisible();
  console.log(await comparablePrice.textContent());

  // Taking Screenshot
  await page.screenshot({
    path: 'screenshots/test2-score-comparables.png',
    fullPage: true
    });
   await page.waitForTimeout(3000);
  });

  test('Test 3 - Verify See More / See Less Functionality', async ({ page }) => {

    await page.goto('https://www.propsoch.com/fair-price-calculator/prestige-somerville/202');

   // Verify See More Button
    const seeMoreButton = page.getByRole('button',{name:'See More Details'}).first();
    await expect(seeMoreButton).toBeVisible();
    await seeMoreButton.click();

    // Verify Unlock Screen
    const unlockScreen = page.locator('.bg-bg-info-weaker')
    await expect(unlockScreen).toBeVisible();
    
    // Verify See Less Button
    const seeLessButton = page.getByRole('button',{name:'See Less Details'}).first();
    await expect(seeLessButton).toBeVisible();
    await seeLessButton.click();

    // Taking Screenshot
   await page.screenshot({
    path: 'screenshots/test3-see-more.png',
    fullPage: true
   });
   await page.waitForTimeout(3000);
  });

  test('Test 4- Verify Need Help Popup', async ({ page }) => {

   await page.goto('https://www.propsoch.com/fair-price-calculator/prestige-somerville/202');
  
   // Verify Need Help
   const needHelpButton = page.getByText('Need Help');
   await expect(needHelpButton).toBeVisible();
   await needHelpButton.click();

   // Verify Cross Button
   const closeButton = page.getByRole('button');
   await expect(closeButton).toBeVisible();
   await closeButton.click();

   // Verify Get Started Button
   const getStartedButton = page.getByRole('button',{name: 'Get Started'});
   await expect(getStartedButton).toBeVisible();
   await getStartedButton.click();

   // Taking Screenshot
   await page.screenshot({
    path: 'screenshots/test4-need-help.png',
    fullPage: true
   });
   await page.waitForTimeout(3000);
  });
  
});