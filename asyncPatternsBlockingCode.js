const http=require('http')

const server=http.createServer((req,res)=>{
    if(req.url==="/"){
        res.end("Welcome to homepage")
        return
    }
    if(req.url==="/about"){
        //BLOCKING CODE
        for(let i=0;i<1000;i++){
            for(let j=0;j<1000;j++){
                console.log(`${i} ${j}`)
            }
        }
        res.end("Welcome to about page")
        return
    }
    res.end("Error page")
})
server.listen(5000,()=>{
    console.log("server is listening on port 5000")
})


// Heavy for loops block the event loop in Node.js.
// Example:

// for(let i=0; i<1000000; i++){
//     for(let j=0; j<1000000; j++){
//         console.log(i, j);
//     }
// }
// While this runs, no other requests can be handled.