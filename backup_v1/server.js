const express = require("express");
const axios = require("axios");
require("dotenv").config();

const extractMemory = require("./extractor");

const {
    getMemory,
    saveMemory
} = require("./brain");


const app = express();

app.use(express.json());


const GROQ_URL =
"https://api.groq.com/openai/v1/chat/completions";



app.post("/chat", async (req,res)=>{


try{


const message = req.body.message;

const phone = String(req.body.phone || "unknown");



// GET CUSTOMER MEMORY

const oldMemory = await getMemory(phone);


console.log(
"\nCUSTOMER MEMORY LOADED:"
);

console.log(oldMemory);




// BUILD PROFILE

const customerProfile = JSON.stringify(
oldMemory,
null,
2
);





// ASK GROQ

const ai = await axios.post(

GROQ_URL,


{

model:"llama-3.1-8b-instant",


messages:[


{

role:"system",

content:

`
You are Naxs AI.

You are a professional AI employee for SkyLink Internet.

Your job is to handle customers like a human employee.


COMPANY:

SkyLink Internet

Industry:
Internet Service Provider


SERVICES:

- Fibre internet
- Home WiFi
- Business internet
- Router installation
- Technical support



PACKAGES:

50 Mbps = KES 2500/month

150 Mbps = KES 5000/month

300 Mbps = KES 10000/month



IMPORTANT RULES:

- Never invent prices.
- Never forget customer information.
- Use customer profile when answering.
- Do not ask for information already known.
- Be helpful and sales focused.
- For installation ask location.
- For complaints troubleshoot first.
- If customer is ready, collect contact details.



CUSTOMER PROFILE:

${customerProfile}



Answer the customer's message using this profile.


`

},


{

role:"user",

content:message

}


]


},


{


headers:{

Authorization:
`Bearer ${process.env.GROQ_API_KEY}`,

"Content-Type":
"application/json"

}

}


);





const reply =
ai.data.choices[0].message.content;







// EXTRACT NEW MEMORY

const newMemory =
await extractMemory(

message,

oldMemory

);





// MERGE OLD + NEW

const finalMemory = {


...oldMemory,

...newMemory,


last_message:
message,


last_reply:
reply,


updated:
new Date().toISOString()


};





await saveMemory(

phone,

finalMemory

);





console.log(
"\nMEMORY UPDATED:"
);

console.log(finalMemory);






res.json({

reply

});





}

catch(error){


console.log(

"FULL ERROR:",

error.response?.data ||
error.message

);


res.status(500).json({

error:"AI failed"

});


}


});






app.listen(3000,()=>{


console.log(
"Naxs AI Brain running on port 3000"
);


});
