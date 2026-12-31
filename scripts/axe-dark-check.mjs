import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const ctx=await browser.newContext({viewport:{width:1440,height:1000}});
await ctx.addInitScript(()=>{localStorage.setItem('zihua-web-state-v1',JSON.stringify({profile:{name:'小满',bio:'不急着成为谁，先好好认识自己。',color:'#2a8a63'},records:[],practice:[],papers:[],daily:{},settings:{fontScale:'standard',theme:'dark'}}));});
const page=await ctx.newPage();
for(const route of ['/','/assess','/assess/quotient/iq','/train','/train/eq','/daily','/types','/builder','/model','/me','/records','/fortune','/fortune/bazi','/fortune/tarot','/fortune/name','/fortune/palm','/fortune/home']){
 await page.goto('http://127.0.0.1:4173'+route,{waitUntil:'networkidle'});
 await page.waitForTimeout(500);
 const res=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa']).analyze();
 const sc=await page.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:innerWidth,theme:document.documentElement.dataset.theme}));
 console.log(route,'dark violations',res.violations.length, sc, res.violations[0]?.id||'', res.violations[0]?.nodes[0]?.target?.join(' ')||'');
}
await ctx.close(); await browser.close();
