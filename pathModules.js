const path=require("path");
console.log(path.sep)//outputs \ on windows but "/" on mac or linux 

const filePath=path.join('/content','subfolder','test.txt')
console.log(filePath)

const base=path.basename(filePath)
console.log(base)

const absolute=path.resolve(__dirname, 'content','subfolder','test.txt')
console.log(absolute)//outputs the absolute file path