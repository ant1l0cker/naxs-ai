const fs=require("fs");


function createCompany(data){


const id =
data.name
.toLowerCase()
.replaceAll(" ","_");



fs.mkdirSync(

`companies/${id}`,

{
recursive:true
}

);



fs.writeFileSync(

`companies/${id}/config.json`,

JSON.stringify(
data,
null,
2
)

);



console.log(
"AI employee created:",
id
);


}



createCompany({

name:"Demo ISP",

industry:"Internet Provider",

services:[
"WiFi",
"Fibre",
"Installation"
],


packages:[

{
name:"100 Mbps",
price:"3000 KES"
}

],


rules:[

"Be professional",

"Ask location"

]

});
