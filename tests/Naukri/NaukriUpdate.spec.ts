
import path from 'path';

import{expect, test} from '@playwright/test'

import dotenv from 'dotenv';
dotenv.config(); // This loads the .env file

test('Naukri Update', async ({ page }) => {
  // 1. Navigate to the login page
  await page.goto('https://www.naukri.com/');

  // 2. Fill credentials using secure environment variables
  // process.env.VARIABLE_NAME reads from your .env file

  await page.getByTitle('Jobseeker Login').click();
  await page.getByPlaceholder('Enter your active Email ID / Username').fill(process.env.NAUKRI_EMAIL!);
  await page.getByPlaceholder('Enter your password').fill(process.env.NAUKRI_PASSWORD!);

  await page.getByRole('button', { name: 'Login', exact: true }).click();
  await page.getByRole('link', { name: 'View profile', exact: true }).click();
  //await page.getByRole('button', { name: 'Update resume', exact: true }).click();

  const filePath = path.resolve(
  'C:\\Users\\jenas3\\Desktop\\SuvradattaJena_9+YExp_QA_Automation.docx'
 );
  await page.setInputFiles('input[type="file"]', filePath);

  await page.locator('.msgBox.success .msg').waitFor({state:'attached', timeout:5000});

  const message = await page.locator('.msgBox.success .msg').textContent();
  console.log(message);
  expect(message).toContain('Resume has been successfully uploaded');

})