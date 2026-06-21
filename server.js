const express = require("express");
require("dotenv").config();

const fs = require("fs");

const askAI = require("./engine/ai");
const extractMemory = require("./extractor");


const {
    getMemory,
    saveMemory
} = require("./brain");


const {
    saveMessage,
    getHistory
} = require("./conversation");



function getCompanyProfile(){

    return JSON.parse(
        fs.readFileSync("./company.json","utf8")
    );

}




const app = express();

app.use(express.json());





app.post("/chat", async(req,res)=>{


    try {


        const message =
            req.body.message;


        const phone =
            String(req.body.phone || "unknown");



        const company =
            getCompanyProfile();



        // CUSTOMER FACT MEMORY

        const oldMemory =
            (await getMemory(phone)) || {};




        // CHAT HISTORY MEMORY

        const history =
            await getHistory(phone);






        const prompt = `


You are Naxs AI employee for:

${company.name}



COMPANY INFORMATION:

${JSON.stringify(company,null,2)}






CUSTOMER FACT MEMORY:

${JSON.stringify(oldMemory,null,2)}






CONVERSATION HISTORY:

${JSON.stringify(history,null,2)}






YOUR PERSONALITY:

You are a real human customer support and sales employee.

You are not a chatbot.

You continue conversations naturally.

You remember previous discussions.






CONVERSATION RULES:

- Do not restart conversations.
- Do not repeat greetings.
- Do not introduce yourself again.
- Do not say "thank you for reaching out" repeatedly.
- Do not repeat customer information.
- Use names naturally.
- Answer the question directly.
- Keep replies natural.
- Ask only useful questions.






SALES RULES:

- Understand customer needs.
- Recommend suitable packages.
- Explain recommendations.
- Handle objections.
- Move toward installation or signup.
- Never pressure.






COMPANY RULES:

- Use company data only.
- Never invent prices.
- Never invent packages.
- Never create fake information.






CUSTOMER MESSAGE:

${message}



`;





        const reply =
            await askAI(prompt);






        // SAVE CHAT HISTORY

        await saveMessage(
            phone,
            "user",
            message
        );


        await saveMessage(
            phone,
            "assistant",
            reply
        );







        // UPDATE CUSTOMER PROFILE

        const newMemory =
            (await extractMemory(
                message,
                oldMemory
            )) || {};






        await saveMemory(

            phone,

            {

                ...oldMemory,
                ...newMemory,


                last_message:
                    message,


                last_reply:
                    reply

            }

        );








        res.json({

            company:
                company.name,


            reply

        });





    } catch(err){


        console.log(
            "FULL ERROR:",
            err
        );


        res.status(500).json({

            error:"AI failed"

        });


    }



});








app.listen(3000,()=>{


    console.log(
        "Naxs Company AI running on port 3000"
    );


});
