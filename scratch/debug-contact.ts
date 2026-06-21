import { chromium } from '@playwright/test';
import path from 'path';

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  // Block Ads
  await page.route('**/*google-analytics*', route => route.abort());
  await page.route('**/*googlesyndication*', route => route.abort());
  await page.route('**/*googleadservices*', route => route.abort());
  await page.route('**/*googletagservices*', route => route.abort());
  await page.route('**/*adsbygoogle*', route => route.abort());
  await page.route('**/*doubleclick*', route => route.abort());
  await page.route('**/*adservice*', route => route.abort());

  // Listeners
  page.on('console', msg => console.log(`PAGE LOG: [${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => console.log(`PAGE JS ERROR: ${err.message}`));
  page.on('dialog', async dialog => {
    console.log(`DIALOG DETECTED: Type=${dialog.type()}, Message="${dialog.message()}"`);
    await dialog.accept();
    console.log('DIALOG ACCEPTED.');
  });

  console.log('Navigating to homepage...');
  await page.goto('https://automationexercise.com/');
  
  console.log('Clicking Contact Us...');
  await page.locator('header a[href="/contact_us"]').click();
  
  console.log('Waiting for Contact Us page...');
  await page.waitForSelector('h2.title:has-text("Get In Touch")');
  await page.screenshot({ path: 'scratch/step1_loaded.png' });

  console.log('Filling out form...');
  await page.locator('input[data-qa="name"]').fill('QA Automator');
  await page.locator('input[data-qa="email"]').fill('qa.automator@test.com');
  await page.locator('input[data-qa="subject"]').fill('Inquiry');
  await page.locator('textarea[data-qa="message"]').fill('This is a test message.');
  
  await page.screenshot({ path: 'scratch/step2_filled.png' });



  console.log('Clicking Submit...');
  await page.locator('input[data-qa="submit-button"]').click();
  
  console.log('Waiting 3 seconds...');
  await page.waitForTimeout(3000);
  await page.screenshot({ path: 'scratch/step3_after_submit.png' });

  const url = page.url();
  console.log(`Current URL: ${url}`);

  const successAlert = page.locator('.status.alert.alert-success');
  const isVisible = await successAlert.isVisible();
  const text = await successAlert.innerText();
  console.log(`Success alert visible: ${isVisible}, text: "${text.trim()}"`);

  await browser.close();
}

main().catch(console.error);
