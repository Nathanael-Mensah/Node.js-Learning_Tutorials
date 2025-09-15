const {readFile,writeFile}=require('fs')
const util=require('util')
const readFilePromise=util.promisify(readFile)
const writeFilePromise=util.promisify(writeFile)

const start=async()=>{
    try{
            
        const first=await readFilePromise('./content/first.txt', 'utf8')
        const second=await readFilePromise('./content/second.txt','utf8')
        await writeFilePromise(
            './content/result-mindgrenade.txt',
            `THIS IS AWESOME:${first} ${second}`, 
            {encoding:'utf8',flag:'a'}
            // {flag:a} 'a' = append, keeps old content and adds new text at the end to
            //mindgrenade.txt
            )
    console.log(first,second)
    }
    catch(err){
        console.log(err)
    }
}
start()