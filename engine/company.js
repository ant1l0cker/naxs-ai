const fs = require("fs");


function getCompany(id){

const file =
`companies/${id}/config.json`;


return JSON.parse(
fs.readFileSync(file)
);


}


module.exports = getCompany;
