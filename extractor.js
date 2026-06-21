const axios = require("axios");
require("dotenv").config();


const GROQ_URL =
"https://api.groq.com/openai/v1/chat/completions";



async function extractMemory(message, oldMemory={}){


const response = await axios.post(

GROQ_URL,


{

model:"llama-3.1-8b-instant",


messages:[


{


role:"system",

content:

`
You are the Naxs Memory Extraction Engine.

Your job is to extract customer information from conversations.

Return ONLY valid JSON.

Do not explain.

Available memory fields:

name,
phone,
email,

country,
city,
area,
address,

current_provider,
package,
speed_requirement,
monthly_budget,

occupation,
company_name,
job_role,

household_size,

primary_usage,
work_from_home,
gaming,
streaming,

devices_count,
router_model,
wifi_issue,

lead_status,
buying_intent,
pain_points,
objections,

payment_method,
subscription_status,

conversation_summary,
important_notes,


Rules:

- Only extract information that exists.
- If information is missing use null.
- Keep old information if new information is not provided.


Current customer memory:

${JSON.stringify(oldMemory)}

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

"Content-Type":"application/json"

}

}


);



const text =
response.data.choices[0].message.content;



try{


return JSON.parse(text);


}

catch(e){


console.log(
"Memory parse failed:",
text
);


return oldMemory;


}


}



module.exports = extractMemory;
