  import { json } from 'express'
import { MongoClient  } from 'mongodb'
    const url="mongodb+srv://moamedabdalwhap_db_user:65oVm5IGNSs0xDLN@student.r6ju179.mongodb.net/"

      const client=new MongoClient(url)

      
      const main= async() => {
        await client.connect()
          const db=client.db('studentinfo')
          const collection=db.collection('info')   
 
                    await collection.insertMany([{   "name":"ali",
    "gradyear":"20",
             "id": "20"}])
          const data=await collection.find().toArray()
                console.log(data) 
            }

      main();

      //just to check the diff
      //2
      //new  branch  line 

      //thanks
      //for all what you done to me 