import assert from 'node:assert/strict';
import * as cheerio from 'cheerio';
const base=(process.argv[2]||'http://127.0.0.1:3190').replace(/\/$/,'');
const routes=['/','/process','/collect','/primary-market','/secondary-market','/portfolio','/about','/news','/licensing','/print-at-home'];
const pages=new Map();
for(const route of routes){
 const response=await fetch(base+route);assert.equal(response.status,200,route);
 const $=cheerio.load(await response.text());pages.set(route,$);
 const labels=$('body > header nav[aria-label="Main navigation"], body header nav.hidden[aria-label="Main navigation"]').first().find('a').map((i,e)=>$(e).text().trim()).get();
 assert.deepEqual(labels,['Portfolio','Process','Collect','Exhibitions','About','News & Press'],route+' main navigation');
 assert.ok($('footer a[href^="mailto:"]').toArray().some(e=>$(e).text().trim()==='Studio inquiries'),route+' studio contact');
}
const home=pages.get('/');assert.equal(home('a').filter((i,e)=>home(e).text().trim()==='Collect Works').attr('href'),'/collect');
const collect=pages.get('/collect');
for(const [label,href] of [['Physical Art','#physical'],['Digital Art','/primary-market'],['Print at Home','/print-at-home'],['Collector Resales','/secondary-market'],['Print Licensing','/licensing']])assert.equal(collect('nav[aria-label="Ways to collect"] a').filter((i,e)=>collect(e).find('h2').text()===label).attr('href'),href);
assert.ok(collect('a[href="/collectors"]').length);
const digital=pages.get('/primary-market');assert.equal(digital('main h1').text(),'Digital Art');assert.ok(digital('h2').text().includes('Tape T Is In The System'));assert.doesNotMatch(digital('main').text(),/Fire and Bone|\$285/);assert.equal(digital('a').filter((i,e)=>digital(e).text().trim()==='Explore the Tape T gallery').attr('href'),'https://spiral-bardionson.superrare.com/gallery');
const portfolio=pages.get('/portfolio');assert.ok(portfolio('main').text().includes('Fire and Bone'));assert.ok(portfolio('main a[href="/balloons-in-the-sky"]').length);
const news=pages.get('/news');assert.equal(news('main h1').text().trim(),'News & Press');assert.equal(news('link[rel="canonical"]').attr('href'),'https://www.bardionson.com/news');assert.equal(news('#press article').length,2);assert.ok(news('#studio-news a[href^="/news/"]').length>2);
for(const old of ['/press','/press/']){
 let response=await fetch(base+old,{redirect:'manual'});assert.equal(response.status,308);
 let destination=new URL(response.headers.get('location'),base);
 // Next.js first normalizes the trailing slash, then applies the legacy redirect.
 if(destination.pathname==='/press') {response=await fetch(destination,{redirect:'manual'});assert.equal(response.status,308);destination=new URL(response.headers.get('location'),base);}
 assert.equal(destination.pathname,'/news');assert.equal(destination.hash,'#press');
}
console.log('Verified six-item navigation, Collect destinations, Tape T feature, studio contact, combined News & Press, and both permanent legacy redirects.');
