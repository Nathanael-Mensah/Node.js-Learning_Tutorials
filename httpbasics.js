const http=require('http')

const server=http.createServer((req,res)=>{
    //console.log("user hit the server")
    //res.end('Homepage')
    console.log(req.method)
    console.log(req.url)
    const url=req.url
    if(url==='/'){
        res.writeHead(200,{'content-type':'text/html'})//200 is a status code meaning request is succesful or ok
        res.write('<h1>HomePage</h1>')
        res.end()
    }
    else if(url==='/about'){
        res.writeHead(200,{'content-type':'text/html'})
        res.write('<h1>About Page</h1>')
        res.end()
    }
    else{
        res.writeHead(404,{'content-type':'text/html'})
        res.write('<h1>Page not found</h2>')
        res.end()
    }

})
server.listen(4500)

//NOTES
//req is the request that is coming in and res is the respone we make to the browser
//res.end() must be used always to signal to the browser to end
//typing in localhost:4500 into browser is always going to show HomePage in h1 regardless.I think this is because
//we didnt setup if statements to check the url.ie if url==='/' meaning if url is homepage or if url==='about'
//meaning if url equals about.so homepage in h1 text is always outputed even if we enter localhost:4500/about
//console.log(req.method) this will show us what type of req this is in this case GET
//console.log(req.url) this will show us the url that was req in this case '/' meaning homepage 
//say I enter localhost:4500/about in the terminal /about is outputted because we requested the about page