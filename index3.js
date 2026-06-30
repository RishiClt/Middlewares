//creating a middleware that counts the number of requests that hit the server
const express = require("express");
const app = express();

let globalHit =0;

function middleWareHitCounter(req , res , next){
    globalHit++;
    next();
}

app.get("/add",middleWareHitCounter,function(req, res){
    let num1 = parseInt(req.query.a);
    let num2 = parseInt(req.query.b);

    res.status(200).json({
        sum : num1+num2
    })

})

app.get("/multiply",middleWareHitCounter,function(req, res){
    let num1 = parseInt(req.query.a);
    let num2 = parseInt(req.query.b);

    res.status(200).json({
        product : num1*num2
    })

})

app.get("/getHits", function(req, res){
    res.status(200).json({
        "number of hits ": globalHit
    })
})


app.listen(3000,()=>{
    console.log("Listening on port 3000")
});
