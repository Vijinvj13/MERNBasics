const mongoose = require('mongoose');
mongoose.connect('mongodb://vijin-user-13:vijinuser13@ac-2umo9kt-shard-00-00.rhhm0xr.mongodb.net:27017,ac-2umo9kt-shard-00-01.rhhm0xr.mongodb.net:27017,ac-2umo9kt-shard-00-02.rhhm0xr.mongodb.net:27017/productDB?ssl=true&replicaSet=atlas-uvodw8-shard-0&authSource=admin&appName=Cluster0')
.then(
    (res)=>{console.log("connection successful")},
)
.catch(
    (err)=>{console.log(err)}
)