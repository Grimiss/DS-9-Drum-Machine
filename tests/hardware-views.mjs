import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:["--no-sandbox","--disable-dev-shm-usage","--mute-audio"]});
try{
 const page=await browser.newPage({viewport:{width:1754,height:886}});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 // Load the built release without network or audio playback.
 await page.route("https://dsm9.test/**",async route=>{
  const relative=new URL(route.request().url()).pathname.replace(/^\/DS-9-Drum-Machine\//,"").replace(/^\//,"")||"index.html";
  const type=relative.endsWith(".js")?"application/javascript":relative.endsWith(".css")?"text/css":"text/html";
  await route.fulfill({body:await readFile("dist/"+relative),contentType:type});
 });
 await page.goto("https://dsm9.test/");
 await page.locator("#main-open").waitFor();
 for(const [width,height] of [[1754,886],[1363,936],[1280,720],[2048,997],[800,1200]]){
   await page.setViewportSize({width,height});await page.waitForTimeout(100);
   const main=await page.locator(".machine").boundingBox(),header=await page.locator(".machine>header").boundingBox(),nav=await page.locator(".top-controls").boundingBox();
   let original=await page.locator(".step").first().getAttribute("aria-pressed");
   for(const [tab,id] of [["song-open","song-dialog"],["mixer-open","mixer-dialog"],["kit-builder-open","kit-builder"]]){
     await page.locator("#"+tab).click();await page.locator("#"+id+"[open]").waitFor();
     assert.equal(await page.locator(".hardware-view[open]").count(),1);
     assert.equal(await page.locator(".mode-group button[aria-pressed=true]").count(),1);
     assert.equal(await page.locator("#"+tab).getAttribute("aria-pressed"),"true");
     assert.equal(await page.locator(".sequencer").isVisible(),false);
     assert.deepEqual(await page.locator(".machine").boundingBox(),main);
     assert.deepEqual(await page.locator(".machine>header").boundingBox(),header);
     assert.deepEqual(await page.locator(".top-controls").boundingBox(),nav);
     const rect=await page.locator("#"+id).boundingBox();
     assert.ok(rect.x>main.x&&rect.x+rect.width<main.x+main.width);
     assert.ok(rect.y>=nav.y+nav.height&&rect.y+rect.height<main.y+main.height);
     if(id==="mixer-dialog"){
       assert.equal(await page.locator(".mx-channel").count(),9);
       assert.equal(await page.locator('.mx-channel [aria-label="PEDAL MIX"]').count(),9);
       const fit=await page.locator(".mx-channel.single:not(.wide) .mx-shape").evaluateAll(els=>els.every(el=>{const r=el.getBoundingClientRect();return [...el.querySelectorAll(".mx-knob")].every(k=>{const b=k.getBoundingClientRect();return b.top>=r.top-1&&b.bottom<=r.bottom+1;});}));
       assert.ok(fit,"single-channel knobs fit");
     }
     if(id==="kit-builder")await page.locator("#kb-pads .kb-trigger-pad").last().waitFor();
   
   }
   await page.locator("#main-open").click();
   assert.equal(await page.locator(".hardware-view[open]").count(),0);
   assert.equal(await page.locator(".step").first().getAttribute("aria-pressed"),original);
   assert.equal(await page.locator("#main-open").getAttribute("aria-pressed"),"true");
   console.log(width,height,"four views passed");
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close();}
