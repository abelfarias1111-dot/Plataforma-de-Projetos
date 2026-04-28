const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  page.on('request', request => {
    const url = request.url();
    if (url.includes('firestore') || url.includes('firebaseio') || url.includes('api')) {
      // console.log('API Call:', url);
    }
  });

  try {
    await page.goto('https://mse-digital.web.app/dashboard', { waitUntil: 'domcontentloaded', timeout: 60000 });
    console.log('Page Title:', await page.title());
    
    // Wait for content
    await page.waitForTimeout(10000);
    
    const bodyText = await page.innerText('body');
    console.log('Body Text:', bodyText);
    console.log('Body Text length:', bodyText.length);
    
    // Search for keywords
    const keywords = ['SIGLA', 'UF', 'Regional', 'Chamado', 'ID'];
    keywords.forEach(kw => {
        if (bodyText.includes(kw)) {
            console.log(`Keyword "${kw}" found!`);
        }
    });

    // Check for elements that look like a dashboard
    const rows = await page.$$eval('tr', els => els.length);
    console.log('Table rows found:', rows);

    if (rows > 0) {
        const firstRow = await page.innerText('tr:nth-child(1)');
        console.log('First row text:', firstRow);
    }

  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await browser.close();
  }
})();
