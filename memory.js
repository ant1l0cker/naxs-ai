const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("naxs_memory.db");


db.serialize(()=>{

db.run(`
CREATE TABLE IF NOT EXISTS customers(

phone TEXT PRIMARY KEY,

name TEXT,

location TEXT,

plan TEXT,

history TEXT

)
`);

});


function getCustomer(phone){

return new Promise((resolve,reject)=>{

db.get(
"SELECT * FROM customers WHERE phone=?",
[phone],

(err,row)=>{

if(err) reject(err);
else resolve(row);

});

});

}



function updateCustomer(phone, data){

return new Promise((resolve,reject)=>{


db.run(

`
INSERT INTO customers
(phone,name,location,plan,history)

VALUES(?,?,?,?,?)

ON CONFLICT(phone)
DO UPDATE SET

name=excluded.name,
location=excluded.location,
plan=excluded.plan,
history=excluded.history

`,

[
phone,
data.name,
data.location,
data.plan,
data.history
],


err=>{

if(err) reject(err);

else resolve();

}

);


});


}



module.exports={
getCustomer,
updateCustomer
};
