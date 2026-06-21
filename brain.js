const sqlite3 = require("sqlite3").verbose();


const db = new sqlite3.Database("naxs_brain.db");



db.serialize(()=>{

db.run(`

CREATE TABLE IF NOT EXISTS memories(

phone TEXT PRIMARY KEY,

data TEXT

)

`);

});





function saveMemory(phone,data){

return new Promise((resolve,reject)=>{


db.run(

`

INSERT INTO memories(phone,data)

VALUES(?,?)

ON CONFLICT(phone)

DO UPDATE SET data=excluded.data

`,

[

String(phone),

JSON.stringify(data)

],


(err)=>{

if(err){

reject(err);

}

else{

resolve();

}

}


);


});


}





function getMemory(phone){

return new Promise((resolve,reject)=>{


db.get(

`

SELECT data FROM memories

WHERE phone=?

`,

[String(phone)],


(err,row)=>{


if(err){

reject(err);

return;

}



if(!row){

resolve({});

return;

}



try{


resolve(
JSON.parse(row.data)
);


}

catch(e){


console.log(
"Memory JSON error"
);


resolve({});


}



}


);


});


}





module.exports={

saveMemory,

getMemory

};
