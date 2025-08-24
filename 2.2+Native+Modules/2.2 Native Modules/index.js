const fs = require("fs");

//fs.writeFile("meassge.txt", "hello from Node.js!", (err) => {
  //  if (err) throw err;
   // console.log("The file has been saved!");
//  });  


fs.readFile("./message.txt", "utf8",  (err, data) => {
    if (err) throw err;
    console.log(data);
  });  