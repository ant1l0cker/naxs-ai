const axios = require("axios");

require("dotenv").config();


async function askAI(prompt){


    try {


        const response = await axios.post(

            "https://api.groq.com/openai/v1/chat/completions",


            {

                model:"llama-3.1-8b-instant",


                messages:[

                    {
                        role:"system",
                        content:prompt
                    }

                ],

                temperature:0.3

            },


            {

                timeout:30000,

                headers:{

                    Authorization:
                    `Bearer ${process.env.GROQ_API_KEY}`,


                    "Content-Type":"application/json"

                }

            }

        );



        return response.data
            .choices[0]
            .message
            .content;



    } catch(error){


        console.log(
            "GROQ ERROR:",
            error.response?.data || error.message
        );


        // retry once

        await new Promise(
            r => setTimeout(r,2000)
        );


        const retry =
        await axios.post(

            "https://api.groq.com/openai/v1/chat/completions",


            {

                model:"llama-3.1-8b-instant",

                messages:[

                    {
                    role:"system",
                    content:prompt
                    }

                ]

            },


            {

                timeout:30000,

                headers:{

                    Authorization:
                    `Bearer ${process.env.GROQ_API_KEY}`,

                    "Content-Type":"application/json"

                }

            }

        );


        return retry.data
        .choices[0]
        .message
        .content;


    }


}


module.exports = askAI;
