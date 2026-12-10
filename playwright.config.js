// @ts-check
// import { defineConfig, devices } from '@playwright/test';
// import { trace } from 'node:console';


// const config=({
//   testDir:'./tests',
//   timeout:40*1000,
//   expect:
//   {
//     timeout:5000
//   },
//   reporter:'html',
//   use: {
//     browserName:'chromium',
//     headless:false,
//     screenshot:'on',
//     trace: 'on',//'retain-on-failure'
//   },

  
// });

// module.exports=config


// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  // 1. Point to your tests directory
  testDir: './tests',
  retries:1,
  
  // 2. Global timeout for each test (40 seconds)
  timeout: 40 * 1000,
  
  // 3. Timeout for individual assertions (5 seconds)
  expect: {
    timeout: 5000
  },
  
  // 4. Opt-in to running tests within files in parallel
  fullyParallel: true,

  // 5. Tell Playwright how many workers to use. 
  // undefined will automatically use half of your computer's available CPU cores.
  workers: undefined, 

  // 6. Setup your HTML reporter
  reporter:[
    ['html'],
    ['allure-playwright',{outputFolder:'allure-results'}]
  ],
   

  // 7. Shared settings for all projects
  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'on',
    trace: 'on', 
  },
});
