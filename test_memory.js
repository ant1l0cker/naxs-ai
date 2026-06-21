const extractMemory =
require("./extractor");


async function run(){


const memory =
await extractMemory(

"My name is Kevin. I live in Nairobi West. I work from home as a developer. I need 150 Mbps internet because Netflix buffers and I have 8 devices."

);


console.log(memory);


}


run();
