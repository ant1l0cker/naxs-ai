const sqlite3 = require("sqlite3").verbose();


const db = new sqlite3.Database(
    "./conversation.db"
);



db.serialize(()=>{

    db.run(`

    CREATE TABLE IF NOT EXISTS chats(

        id INTEGER PRIMARY KEY AUTOINCREMENT,

        phone TEXT,

        role TEXT,

        message TEXT,

        created_at DATETIME DEFAULT CURRENT_TIMESTAMP

    )

    `);

});





function saveMessage(
    phone,
    role,
    message
){

    return new Promise((resolve,reject)=>{


        db.run(

        `INSERT INTO chats
        (phone,role,message)
        VALUES(?,?,?)`,

        [
            phone,
            role,
            message
        ],

        err=>{

            if(err)
                reject(err);
            else
                resolve();

        }

        );


    });

}





function getHistory(phone){


    return new Promise((resolve,reject)=>{


        db.all(

        `SELECT role,message 
        FROM chats
        WHERE phone=?
        ORDER BY id DESC
        LIMIT 10`,

        [phone],


        (err,rows)=>{


            if(err)
                reject(err);

            else
                resolve(
                    rows.reverse()
                );

        }


        );


    });



}



module.exports={

saveMessage,
getHistory

};
