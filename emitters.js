const EventEmitters=require("events")
const CustomEmitter=new EventEmitters()

CustomEmitter.on('response', () => {
    console.log("data recieved")
})
CustomEmitter.on('response',()=>{
    console.log("some other logic here")
})
CustomEmitter.emit('response')
//to see all output we must always use 'variableName'.on before .emit


// Key Points About EventEmitters:

// 1. `.on('eventName', callback)` registers a listener for that event.

// 2. You can register **multiple listeners** for the same event — all will run in the order they were registered.

// 3. `.emit('eventName')` triggers all listeners for that event immediately.

// 4. If you call `.emit` before registering listeners, nothing will happen — because the event has no listeners yet.

//  Always make sure to set up `.on()` **before** `.emit()` if you want your listeners to run.
