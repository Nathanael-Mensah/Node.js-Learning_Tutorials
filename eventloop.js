const {readFile}=require('fs')
console.log("started a first task")

//CHECK FILE PATH
readFile('./content/first.txt','utf8', (err,result)=> {
    if(err){
        console.log(err)
        return
    }
    console.log(result)
    console.log("completed first task")
})
console.log("starting next task")

//1.Javascript is synchronous meaning it executes line by line.
//2.Node.js runs code top to bottom (synchronous first).ie console.log
//Asynchronous code ie readFile is read last.ie console.log(result) console.log("completed first task")
//NB: Async tasks wait in the background and only run when synchronous code is done.

//Asynchronous includes