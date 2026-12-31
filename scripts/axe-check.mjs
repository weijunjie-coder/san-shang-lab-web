import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const ctx=await browser.newContext({viewport:{width:1440,height:1000}}); const page=await ctx.newPage();
for (const route of ['/', '/assess', '/assess/quotient/iq', '/train', '/train/eq', '/daily', '/types', '/builder', '/records', '/model', '/me', '/fortune', '/fortune/bazi', '/fortune/tarot', '/fortune/name', '/fortune/palm', '/fortune/home']) {
 await page.goto('http://127.0.0.1:4173'+route,{waitUntil:'networkidle'});
 await page.waitForTimeout(500);
 const res=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa']).analyze();
 console.log('\n'+route, res.violations.length, 'violations');
 for(const v of res.violations.slice(0,12)) console.log(' -',v.impact,v.id,v.nodes.length,'nodes', v.nodes[0]?.target?.join(' '), '|', v.nodes[0]?.failureSummary?.split('\n')[1]);
}
await ctx.close(); await browser.close();
