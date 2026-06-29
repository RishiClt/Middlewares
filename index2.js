//create a middleware that will accept only 18+ users

const express = require("express");
const app = express();


function adultMiddleWare(req , res , next){
    if(req.query.age >=18){
        next();
    }else{
        res.status(411).json({
            message : "You must be 18 or above to visit the webiste"
        })
    }
}

app.use(adultMiddleWare);

app.get("/access" ,(req , res)=>{
    res.status(200).json({
        message : "Successfully accessed the vault"
    })
})


app.listen(3000,()=>{
    console.log("Application is listening on port 3000")
})