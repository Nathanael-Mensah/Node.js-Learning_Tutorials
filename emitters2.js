const Emitter=require('events')
const EventEmitter=new Emitter()

EventEmitter.on('response',(name,id) =>{
    console.log(`data recieved with name ${name} and id ${id}`)
})
EventEmitter.on('response', ()=>{
    console.log('some other logic here')
})
EventEmitter.emit('response',"john", 271)