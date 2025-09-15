const http=require('http')
const {readFileSync}=require('fs')

const htmlfile=readFileSync('./httphtmlfile.html')
const server=http.createServer((req,res)=>{
    const url=req.url
    if(url==='/'){
        res.writeHead(200,'content-type=text/html')
        res.write(htmlfile)
        res.end()
    }
    else{
        res.writeHead('content-type:text/html')
        res.write('<h1>Oops we cannot find the page you are looking for</h1>')
        res.end()
    }
})
server.listen(3500)