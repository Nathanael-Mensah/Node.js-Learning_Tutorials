const {readFile,writeFile}=require('fs').promises

const start=async()=>{
    try{
        const first=await readFile('./content/first.txt','utf8')
        const second=await readFile('./content/second.txt','utf8')

        await writeFile(
            './content/result.txt',
            `THIS IS AWESOME:${first} ${second}`,
            {encoding:'utf8',flag:'a'}
            // {flag:a} 'a' = append, keeps old content and adds new text at the end to
            //result.txt
        )
        console.log("Files Combined and appended succesfully")
    }
    catch(err){
        console.log(err)
    }

}
start()
