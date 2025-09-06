//const http=require("http");

//const server=http.createServer((req,res)=>{
//    res.write("Welcome to our homepage")
//    res.end
//})
//server.listen(3000)

const http=require("http")
const server=http.createServer((req,res)=>{
    if(req.url==="/"){
        res.end("Welcome to our home page")
        return
    }
    if(req.url ==="/about"){
        res.end("Here is our short history")
        return
    }
    res.end(`
        <h1>Oops!</h1>
        <p>We can't seem to find the page you are looking for</p>
        <a href="/">back home</a>
        `)
})
server.listen(2000,()=>{
    console.log("Server listening on port 2000");
});