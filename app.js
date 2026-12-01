let express=require('express')
let mainRoute=require('./src/routes/mian.route')
require('dotenv').config();
let cors=require('cors')
let app=express()
let mongoose=require('mongoose')
let port=3000

// json undefine
app.use(express.json())
// port block
app.use(cors())


let dburl=process.env.dbURL
mongoose.connect(dburl)
.then(()=>console.log('db connected'))
.catch((e)=>console.log('error :',e))


app.use('/api',mainRoute)



app.listen(port,()=>{
    console.log('server runing on port :',port)
})