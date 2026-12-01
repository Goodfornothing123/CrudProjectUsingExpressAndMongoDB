const express=require("express")
const app=express()
const Student=require("./models/students-model")
const connectDb=require('./config/database')
const userRouter=require('./Routes/user.router')

connectDb()

app.set('view engine','ejs')


app.use(express.urlencoded({extended:true}))

app.use(userRouter)

const PORT = process.env.PORT || 3000

app.listen(PORT, (req,res) => {
    console.log(`Server is running on port number: ${PORT}`);
    
})
