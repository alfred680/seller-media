const jsonserver=require("json-server")


const cors=require("cors")


const server=jsonserver.create()


const middleware=jsonserver.defaults()
const router= jsonserver.router('db.json')


server.use(cors())
server.use(middleware)
server.use(router)

const PORT=process.env.PORT ||3000


server.listen(PORT,()=>{
    console.log(`server is running in port ${PORT}`);
    
})

