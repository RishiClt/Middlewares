//create a middleware function that logs incoming requests HTTP method , URL and timestamp to the console


const express = require("express");
const app = express();


function middleWareLogger(req , res , next){
    
    const now = new Date();

    const method = req.method;
    const url = req.url;
    const timestamt = now.toLocaleTimeString('en-US');

    console.log("---Logs---");
    console.log("HTTP method type :"+method);
    console.log("URL : "+url);
    console.log("Time of hit "+timestamt);

    next();

}

app.use(middleWareLogger);

app.get("/get",function (req , res){
    res.status(200).json({
        messgae : "request hit success"
    })
})


app.listen(3000, ()=>{
    console.log("Application started listening on port 3000")
})