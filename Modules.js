//Common JS Every file is module (by default)
//Encapsulated Code (only share minimum)

const names=require("./Modules2");
const sayHi=require("./Modules3");
const data=require("./Modules4(Alternative Syntax)");
require("./mindgrenade");//we didnt set this to a variable because we have a function in that file or module
//.ie mindgrenade.js and we also run or executed the fuction in the file

console.log(data)
console.log(names)

sayHi("susan");
sayHi(names.John);
sayHi(names.Peter);