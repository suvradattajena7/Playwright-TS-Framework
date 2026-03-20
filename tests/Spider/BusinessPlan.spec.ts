import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config(); // This loads the .env file

test('Brand page tests', async ({ page }) => {
  
   test.setTimeout(120000);
   const comment = 'Test Comment';
   const updatedComment = 'updated Comment';

   // Set Viewport size
    await page.setViewportSize({ width: 1920, height: 1080 }); 
   //visit site
  await page.goto('https://cmg-oasis-dev-analyticshub.roche.com/analyticshub/saif');
  await page.locator('#identifierInput').fill('jenas3');
  await page.locator('#identifierInput').press('Enter');
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.SPIDER_PASSWORD!);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForLoadState('networkidle');
  await page.locator('.icon.icon__businessplan').click();
  //select option sop and dropdown values oncology and Breast cancer
  await page.locator('.ant-select-selection-item').first().click();
  await page.getByTitle('OMNI').locator('div').click();
  await page.locator('.ant-select.ant-select-outlined.custom-select > .ant-select-selector').first().click();
  await page.getByText('Flu').click();
  await page.locator('.ant-select-selector').nth(1).click();
  await page.locator('.ant-select-show-arrow.ant-select-show-search').nth(2).click();
  //await page.locator('.Fgh4LlNk_ru7gVqvAb6w', { hasText: 'Xofluza' }).first().click();
  await page.locator('//div[contains(@class,"ant-select-dropdown") and .//*[text()="Xofluza"]]').first().click();
  //comment on graph and verify comment added successfully
  await page.locator('.icon.icon__add_blue').first().click();
  await expect(page.getByText('Add Comment')).toBeVisible();
  await page.getByRole('textbox').click();
  await page.getByRole('textbox').fill(comment);
  await page.getByRole('button', { name: 'Submit' }).click();
 // await expect(page.getByText('Comment Added successfully!')).toBeVisible();
  const commentLocator = page.locator("//div[@class='VWlMenD4NiquSi3IhY4Q'][1]/div[2]");
  await expect(commentLocator).toHaveText('Test Comment', { timeout: 15000 });
  console.log('✅ Comment verified successfully');
  
  //add graph to my view and check comment displayed or not
  await page.locator("//div[@class='hFJpH4lvdJCSxaPvZOAL'][1]/i[1]").nth(0).click();
  await page.locator('[data-menu-id*="addtoview"]').click();
  //fetch card title and assert titles from grapth and my view are same
  const firstCard = page.locator('.aUZqnCy5KRy3sPKnQMGe').first();

  const graphTitle = await firstCard.locator('div > div > span > div').textContent();
  const name = await firstCard.locator('div > div > span > div > span').textContent();
  const expectedGraphTitle = ` ${graphTitle}`
  await expect(page.getByText('Card added successfully!')).toBeVisible();
  await page.getByTitle('My View').first().click();
  await expect(page.locator('//div[text()="My View"]')).toBeVisible({ timeout: 15000 });
  const actualGraphTitle = await page.locator('.jgAYGFZMJk3vLzDbiV_L').first().textContent();
  //expect(actualGraphTitle).toEqual(expectedGraphTitle);
  const myViewCommentLocator =  page.locator('div.H7xE1tqF3CIooH24TsUN').first();
  const myVeiwCommnet = await myViewCommentLocator.locator('div:nth-child(2)').first().textContent();
  expect( myVeiwCommnet).toEqual(comment);

  //edit comment and verify if comments are edited in my view also
  await page.goBack();
  await expect(page).toHaveURL(/\/businessplan$/);
  const editCommentLocator =  await page.locator('div.VWlMenD4NiquSi3IhY4Q:has(:nth-child(2) i.icon.icon__edit) i.icon.icon__edit').first().click();
  await expect(page.getByText('Edit Comment')).toBeVisible();
  await page.getByRole('textbox').clear();
  await page.getByRole('textbox').fill(updatedComment);
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('Comment Updated successfully!')).toBeVisible();
  
  await page.getByTitle('My View').first().click();
  await expect(page.locator('//div[text()="My View"]')).toBeVisible({ timeout: 15000 });
  const myViewCommentLocator2 =  page.locator('div.H7xE1tqF3CIooH24TsUN').first();
  const updatedMyVeiwCommnet = await myViewCommentLocator2.locator('div:nth-child(2)').textContent();
  expect(updatedMyVeiwCommnet).toEqual(updatedComment);

  //pin comment
  await page.goBack();
  await page.locator('.icon.icon__comments_grey').first().click();
  const firstComment = page.locator('ul.ant-list-items > li.ant-list-item').first();
  await firstComment.locator('.icon.icon__pinned').click();
  await expect( page.getByText('Comment pinned successfully!')).toBeVisible();
  const commentText = await firstComment.locator('.fufUA7DcazgwbKTskbbw').textContent();
  //await expect(firstComment.locator('span:has(i:text("Pinned"))')).toBeVisible();
  console.log(commentText);
  page.locator('.icon.icon__chart_grey').click();
  const pinnedCommentOnGraphView =page.locator('div.VWlMenD4NiquSi3IhY4Q').first();
  //await expect(pinnedCommentOnGraphView.locator('span:has(i:text("Pinned"))')).toBeVisible();
  const pinnedCommentOnGraphText = await pinnedCommentOnGraphView.locator('> div:nth-child(2)').textContent();
  console.log(pinnedCommentOnGraphText);
  expect(pinnedCommentOnGraphText).toEqual(commentText);
  await pinnedCommentOnGraphView.locator('.icon.icon__unpinned').click();
  await expect(page.getByText('Comment unpinned successfully!')).toBeVisible();

  //go to my view and delete that view from myview section
  await page.getByTitle('My View').first().click();
  await page.locator('.ant-dropdown-trigger.icon.icon__card-options').first().click();
  await page.getByText('Remove from My View').click();
  //await expect( page.getByText('Card deleted successfully!')).toBeVisible();
  await page.reload();
  expect(await page.locator('.wMES1D7x3YmVXYUbS6sm').textContent()).toEqual('No Cards Configured');
});


