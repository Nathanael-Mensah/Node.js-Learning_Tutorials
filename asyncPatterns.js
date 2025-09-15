const {readFile}=require("fs")
function getText(path){
    return new Promise((resolve,reject)=>{
        readFile(path,'utf8',(err,data)=>{
            if(err){
                reject(err)
            }
            else{
                resolve(data)
            }
        })

    })
}
async function read(){
    try{
        const readContent= await getText('./content/first.txt')
        console.log(readContent)
    }
    catch(err){
        console.log(err)
    }
}
read()