(function(root){
"use strict";
const specs={
homehelp:{name:"Managed home services / workforce utilisation",fields:[
["Paid shift hours",8,0.25,24],["Billable hours per shift",5,0,24],["Net customer receipts per billable hour (₹)",160,0,1e6],["Incremental servicing cost per billable hour (₹)",20,0,1e6],["Worker payout per paid shift (₹)",650,0,1e7],["Allocated local hub costs per shift (₹)",100,0,1e7]],
calc:([shift,bill,price,variable,payout,local])=>{let spread=price-variable,fix=payout+local,breakeven=spread>0?fix/spread:null;return [
["Billable utilisation",100*bill/shift,"%"],["Customer receipts per shift",bill*price,"rs"],["Local contribution per shift",bill*spread-fix,"rs"],["Break-even billable hours",breakeven,"hr"],["Break-even utilisation",breakeven===null?null:100*breakeven/shift,"%"],["Break-even receipts per billable hour",bill>0?variable+fix/bill:null,"rs"]]},
note:"Illustrative paid-shift model, not actual Pronto financials or wage policy. Customer receipts are net of discounts and tax, before worker and operating costs; not necessarily accounting revenue. Local contribution excludes CAC, central overhead, tax, capex and financing; it is not EBITDA. Break-even above 100% is unattainable within the assumed shift."},
cohort:{name:"Subscription / consumer fintech",fields:[
["Active users",100000,0,1e9],["Monetised users (%)",8,0,100],["Annual net revenue per payer (₹)",1200,0,1e9],["Contribution margin (%)",65,0,100],["Acquisition cost per payer (₹)",1000,0,1e9],["Annual paying-user churn (%)",35,0.1,100]],
calc:([u,p,r,m,c,ch])=>{let payers=u*p/100,rev=payers*r,con=rev*m/100;return [
["Annualised net revenue",rev,"cr"],["Payer LTV / CAC",c>0&&ch>0?r*m/100/(ch/100)/c:null,"x"],["CAC payback",r*m>0?12*c/(r*m/100):null,"mo"],["Contribution before acquisition",con,"cr"]]},
note:"LTV assumes constant annual churn and contribution margin. Payback excludes churn during payback and fixed costs. Not an actual company forecast."},
qsr:{name:"QSR / cloud kitchen",fields:[
["Active outlets",10,1,100000],["Orders per outlet per day",60,0,100000],["Trading days per year",360,1,366],["Net average order value (₹)",300,0,1e6],["Food cost (% of net sales)",30,0,100],["Packaging (% of net sales)",6,0,100],["Blended platform fees (% of net sales)",18,0,100],["Other variable costs (% of net sales)",6,0,100],["Monthly fixed cost per outlet (₹)",160000,0,1e9],["Opening capex per outlet (₹)",1200000,0,1e10]],
calc:([n,o,d,a,f,p,g,v,fix,cap])=>{let cm=1-(f+p+g+v)/100,annual=n*o*d*a,monthly=o*d/12*a*cm-fix;return [
["Annual net outlet sales",annual,"cr"],["Order contribution margin",cm*100,"%"],["Monthly outlet contribution after fixed costs",monthly,"lakh"],["Simple capex payback",monthly>0?cap/monthly:null,"mo"],["Break-even orders / outlet / day",a*cm>0?fix/(a*cm*(d/12)):null,"plain"],["Annual network outlet contribution",monthly*12*n,"cr"]]},
note:"Fixed costs are outlet labour, occupancy and other recurring store costs. Excludes corporate overhead, financing, tax, working capital, depreciation and ramp-up. Payback is static, only shown for positive monthly contribution."},
market:{name:"Marketplace / transaction platform",fields:[
["Monthly transactions",50000,0,1e9],["Gross transaction value per order (₹)",500,0,1e9],["Net take rate (%)",10,0,100],["Variable costs (% of net revenue)",40,0,100],["Monthly fixed costs (₹)",2000000,0,1e10]],
calc:([n,a,t,v,f])=>{let g=n*a,r=g*t/100,c=r*(1-v/100);return [
["Annualised GMV",12*g,"cr"],["Annualised net revenue",12*r,"cr"],["Monthly contribution before fixed cost",c,"lakh"],["Monthly operating contribution",c-f,"lakh"],["Break-even monthly transactions",a*t/100*(1-v/100)>0?f/(a*t/100*(1-v/100)):null,"plain"]]},
note:"GMV is not revenue. Take rate means net revenue retained per gross transaction; excludes tax, financing, one-off expenses and capex."},
d2c:{name:"D2C / e-commerce",fields:[
["Monthly orders",10000,0,1e9],["Net basket value (₹)",900,0,1e9],["Product cost (% of net revenue)",45,0,100],["Fulfilment / payment costs (%)",12,0,100],["Marketing (% of net revenue)",15,0,100],["Returns allowance (% of net revenue)",5,0,100],["Monthly fixed costs (₹)",1000000,0,1e10]],
calc:([n,a,p,f,m,r,c])=>{let rev=n*a,cm=1-(p+f+m+r)/100,mcon=rev*cm;return [
["Annualised net sales",12*rev,"cr"],["Contribution margin",cm*100,"%"],["Monthly operating contribution",mcon-c,"lakh"],["Break-even orders / month",a*cm>0?c/(a*cm):null,"plain"]]},
note:"Monthly orders and net basket are assumptions; returns allowance should not double-count refunds already netted in revenue. Excludes capex, financing and taxes."}
};
const defaults=k=>specs[k].fields.map(f=>f[1]);
function model(k,values){if(!specs[k]||!Array.isArray(values)||values.length!==specs[k].fields.length||values.some((v,i)=>!Number.isFinite(v)||v<specs[k].fields[i][2]||v>specs[k].fields[i][3]))throw Error("Enter valid assumptions within the displayed ranges.");if(k==="homehelp"&&values[1]>values[0])throw Error("Billable hours cannot exceed the paid shift hours.");return specs[k].calc(values)}
function format(v,u){if(v===null||!Number.isFinite(v))return "N/A";const f=(n)=>n.toLocaleString("en-IN",{maximumFractionDigits:2});if(u==="rs")return (v<0?"−":"")+"₹"+f(Math.abs(v));if(u==="cr")return (v<0?"−":"")+"₹"+f(Math.abs(v)/1e7)+" cr";if(u==="lakh")return (v<0?"−":"")+"₹"+f(Math.abs(v)/1e5)+" L";return f(v)+({x:"x",mo:" mo","%":"%",plain:"",hr:" h"}[u]||"")}
function scenario(k,v,dir){let a=[...v];if(k==="homehelp"){a[1]=Math.min(a[0],Math.max(0,a[1]+dir*a[0]*0.1875))}else if(k==="cohort"){a[1]=Math.min(100,Math.max(0,a[1]*(1+dir*.2)));a[5]=Math.min(100,Math.max(.1,a[5]*(1-dir*.2)))}else if(k==="qsr"){a[1]=Math.max(0,a[1]*(1+dir*.2));a[3]=Math.max(0,a[3]*(1+dir*.1))}else {a[0]=Math.max(0,a[0]*(1+dir*.2));a[1]=Math.max(0,a[1]*(1+dir*.1))}return a.map((n,i)=>Math.min(specs[k].fields[i][3],Math.max(specs[k].fields[i][2],n)))}
const clean=(s,max=3000)=>typeof s==="string"?s.trim().slice(0,max):"";
function url(s){let u=new URL(s);if(u.protocol!=="https:"||u.username||u.password)throw Error("Use a public HTTPS source URL without credentials.");return u.href}
const sourceTypes=["Company","Investor","Regulator","Reporting","Other"];
function record(x){if(!x||!["date","label","url","fact"].every(k=>typeof x[k]==="string"&&x[k].trim()&&x[k].length<=3000))throw Error("Every record needs date, label, URL and fact.");return {date:clean(x.date,100),label:clean(x.label,240),url:url(x.url),fact:clean(x.fact),type:sourceTypes.includes(x.type)?x.type:"Other"}}
function normalizeHighlights(items){const seen=new Set;return (Array.isArray(items)?items:[]).flatMap(h=>{try{if(!h||typeof h.text!=="string"||!Array.isArray(h.urls)||h.urls.length<1||h.urls.length>2)return [];let t=clean(h.text,270),urls=h.urls.map(url);if(!t||new Set(urls).size!==urls.length||seen.has(t))return [];seen.add(t);let facts=Array.isArray(h.facts)?h.facts.map(f=>clean(f)):[];return [{text:t,urls,facts}]}catch{return []}}).slice(0,4)}
function parse(raw){let a=JSON.parse(raw.trim().replace(/^\x60\x60\x60(?:json)?\s*/i,"").replace(/\s*\x60\x60\x60$/,""));if(Array.isArray(a))a={evidence:a};if(!a||typeof a!=="object"||!Array.isArray(a.evidence)||a.evidence.length>20)throw Error("Expected an object with an evidence array of up to 20 records (or the earlier array format).");let evidence=a.evidence.map(record),seen=new Set;for(const x of evidence){if(seen.has(x.url))throw Error("Duplicate source URL in import.");seen.add(x.url)}let strings=k=>Array.isArray(a[k])?a[k].filter(x=>typeof x==="string"&&x.trim()).slice(0,12).map(x=>clean(x,600)):[];let peers=Array.isArray(a.peers)?a.peers.filter(x=>x&&typeof x.name==="string"&&x.name.trim()&&typeof x.reason==="string").slice(0,8).map(x=>({name:clean(x.name,100),reason:clean(x.reason,400)})):[];let memoHighlights=normalizeHighlights(a.memoHighlights);if(!evidence.length&&!peers.length&&!strings("hypotheses").length&&!strings("questions").length&&!memoHighlights.length)throw Error("No research records or suggestions were found.");return {company:clean(a.company,150),evidence,peers,memoHighlights,hypotheses:strings("hypotheses"),questions:strings("questions")}}
const gateStatuses=["Unresolved","Supported by evidence","Challenged by evidence"];
const genericGates=[
 {id:"demand",name:"Demand and repeat usage",question:"Is customer demand durable without discounts?",challenge:"Weak repeat usage or willingness to pay after promotions.",needed:"Cohort retention, repeat purchase, customer interviews and normal prices."},
 {id:"unit",name:"Unit economics",question:"Can the operating model generate sustainable contribution?",challenge:"Negative contribution even at realistic scale and pricing.",needed:"Net revenue reconciliation, variable cost, fixed cost, CAC and payback."},
 {id:"moat",name:"Competition and defensibility",question:"What advantage is hard for competitors to replicate?",challenge:"Interchangeable product or economics dependent on continued subsidies.",needed:"Competitive alternatives, switching behaviour, distribution and differentiated execution."},
 {id:"risk",name:"Governance and execution",question:"Can the team scale responsibly with sufficient capital?",challenge:"Material unresolved ownership, runway, compliance or execution risks.",needed:"Current corporate structure, runway, team and relevant regulatory evidence."}
];
function normalizeGates(items){const seen=new Set;return (Array.isArray(items)?items:genericGates).filter(g=>g&&typeof g.id==="string"&&typeof g.name==="string"&&typeof g.question==="string"&&typeof g.challenge==="string"&&typeof g.needed==="string").slice(0,12).map(g=>{let id=clean(g.id,80),note=clean(g.note,2000),status=note&&gateStatuses.includes(g.status)?g.status:"Unresolved";return {id,name:clean(g.name,120),question:clean(g.question,600),challenge:clean(g.challenge,600),needed:clean(g.needed,600),status,note,updated:clean(g.updated,40)}}).filter(g=>g.id&&!seen.has(g.id)&&seen.add(g.id))}
function gateSummary(items){let gates=normalizeGates(items);return {open:gates.filter(g=>g.status==="Unresolved").length,supported:gates.filter(g=>g.status==="Supported by evidence").length,challenged:gates.filter(g=>g.status==="Challenged by evidence").length}}
function shiftMatrix(inputs){model("homehelp",inputs);let [shift,bill,price]=inputs;let hours=[Math.max(0,bill-shift*.1875),bill,Math.min(shift,bill+shift*.1875)],prices=[Math.max(0,price-30),price,price+30];return {hours,prices,rows:prices.map(p=>hours.map(h=>{let a=[...inputs];a[1]=h;a[2]=p;return model("homehelp",a)[2][1]}))}}
function removeCompany(state,id,date){
const i=state.companies.findIndex(c=>c.id===id);if(i<0)throw Error("Startup workspace not found.");
if(!Array.isArray(state.archived))state.archived=[];
const [company]=state.companies.splice(i,1);state.archived.push({...company,removedAt:date});
if(state.selected===id||!state.companies.some(c=>c.id===state.selected))state.selected=state.companies[Math.min(i,state.companies.length-1)]?.id||null;
return company;
}
function restoreCompany(state,id){
const i=(state.archived||[]).findIndex(c=>c.id===id);if(i<0)throw Error("Removed startup not found.");
let company=state.archived[i];if(state.companies.some(c=>c.id===company.id||c.name.toLowerCase()===company.name.toLowerCase()))throw Error("An active startup already has this name. Rename it before restoring the removed workspace.");
state.archived.splice(i,1);const {removedAt,...restored}=company;state.companies.push(restored);state.selected=restored.id;return restored;
}
const api={specs,defaults,model,format,scenario,record,parse,clean,normalizeHighlights,sourceTypes,gateStatuses,normalizeGates,gateSummary,shiftMatrix,removeCompany,restoreCompany};if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.ScoutCore=api;
})(typeof globalThis!=="undefined"?globalThis:this);
