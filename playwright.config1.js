// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';
import { permission } from 'node:process';


const config = ({
  testDir: './tests',
  timeout: 40 * 1000,
  retries:1,
  expect:
  {
    timeout: 5000
  },
  reporter: 'html',
  projects: [
    {
      name:'safari',
      use: {
        browserName: 'webkit',
        headless: true,
        screenshot: 'off',
        trace: 'on',//'retain-on-failure'
        //...devices['iPhone 15 Pro Max'],
        video:'retain-on-failure'
      }

    },
      {
      name:'chrome',
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        ignoreHttpsErrors:true,
        permission:['geolocation'],
        trace: 'on',//'retain-on-failure'
        //viewport:{width:900,height:900},
        //video:'retain-on-failure'
      }

    }
  ]


});

module.exports = config

