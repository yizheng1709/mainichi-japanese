const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+__dirname+'/dump.html');await p.waitForTimeout(500);
const x=await p.evaluate(()=>JSON.stringify(window.__X));require('fs').writeFileSync(__dirname+'/data.json',x);console.log(x.length);await b.close()})();
