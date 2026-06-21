const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("naxs.db");


db.serialize(()=>{


db.run(`
CREATE TABLE IF NOT EXISTS organizations (

id INTEGER PRIMARY KEY AUTOINCREMENT,

organization_name TEXT,

industry TEXT,

ai_name TEXT,

tone TEXT,

services TEXT,

pricing TEXT,

rules TEXT,

faq TEXT,

active INTEGER

)
`);



const isp = {

organization_name:"SkyLink Internet",

industry:"Internet Service Provider",

ai_name:"SkyLink Assistant",

tone:"Professional and friendly",

services:
"Home fibre installation, WiFi setup, Router configuration, Business internet",

pricing:
"Installation KES 3000, Home plans KES 2500/month, Business KES 8000/month",

rules:
"Never promise installation before checking coverage. Never approve discounts. Collect customer location. Escalate billing issues.",

faq:
"Coverage, packages, installation process, troubleshooting",

active:1

};



db.run(

`INSERT INTO organizations 
(
organization_name,
industry,
ai_name,
tone,
services,
pricing,
rules,
faq,
active
)
VALUES (?,?,?,?,?,?,?,?,?)`,

[
isp.organization_name,
isp.industry,
isp.ai_name,
isp.tone,
isp.services,
isp.pricing,
isp.rules,
isp.faq,
isp.active
]


);



});


console.log("Naxs database ready");
