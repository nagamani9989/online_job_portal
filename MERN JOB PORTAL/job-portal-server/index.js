const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');
const jwt = require("jsonwebtoken");
const path = require("path");



const port = process.env.PORT || 4000;

require('dotenv').config()
require('./db/connection');


// middle ware
app.use(express.json())
app.use(cors())





//user:2211cs010283
//password is:2nhTTDFlkdrVv8i3

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const { type } = require('os');
const { error } = require('console');
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@job-portal-demo.vujsyqw.mongodb.net/?retryWrites=true&w=majority&appName=job-portal-demo`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
   
    // create db
    const db = client.db("mernJobPortal")
    const jobsCollections = db.collection("demoJobs")
   // const JobsCollections = db.collection("Users")
    


     //Schema creating for user model  
   // Schema for creating user model
const Users = mongoose.model("Users", {
  name: {
    type: String,
  },
  email: {
    type: String,
    unique: true,
  },
  password: {
    type: String,
  },
  cartData: {
    type: Object,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});
//Create an endpoint at ip/login for login the user and giving auth-token
app.post('/login', async (req, res) => {
  console.log("Login");
    let success = false;
    let user = await Users.findOne({ email: req.body.email });
    if (user) {
        const passCompare = req.body.password === user.password;
        if (passCompare) {
            const data = {
                user: {
                    id: user.id
                }
            }
			success = true;
      console.log(user.id);
			const token = jwt.sign(data, 'secret_ecom');
			res.json({ success, token });
        }
        else {
            return res.status(400).json({success: success, errors: "please try with correct email/password"})
        }
    }
    else {
        return res.status(400).json({success: success, errors: "please try with correct email/password"})
    }
})

//Create an endpoint at ip/auth for regestring the user in data base & sending token
app.post('/signup', async (req, res) => {
  console.log("Sign Up");
        let success = false;
        let check = await Users.findOne({ email: req.body.email });
        if (check) {
            return res.status(400).json({ success: success, errors: "existing user found with this email" });
        }
        let cart = {};
          for (let i = 0; i < 300; i++) {
          cart[i] = 0;
        }
        const user = new Users({
            name: req.body.username,
            email: req.body.email,
            password: req.body.password,
            cartData: cart,
        });
        await user.save();
        const data = {
            user: {
                id: user.id
            }
        }
        
        const token = jwt.sign(data, 'secret_ecom');
        success = true; 
        res.json({ success, token })
    })

   

    


    // post a job
    app.post("/post-job", async(req,res) => {
        const body =req.body;
      
       // console.log(body)
       const result = await jobsCollections.insertOne(body);
       if(result.insertedId){
        return res.status(200).send(result);
       }else{
        return res.status(404).send({
            message:"password is wrong",
            status: false
        })
       }
    })

    // get all jobs
    app.get("/all-jobs",async(req,res)=>{
       const jobs = await jobsCollections.find().toArray();
       res.send(jobs);
    })

     //get single job using id
     app.get("/all-jobs/:id", async(req,res) =>{
      const id =req.params.id;
     const job = await jobsCollections.findOne({
        _id: new ObjectId(id)
      })
      res.send(job)
    })

     
    // get jobs by email
   app.get("/myJobs/:email", async(req, res) =>{
    //console.log(req.params.email)
    const jobs = await jobsCollections.find({postedBy : req.params.email}).toArray();
    res.send(jobs)
   })
   
   //delete a job
   app.delete("/job/:id", async(req,res) =>{
    const id= req.params.id;
    const filter = {_id: new ObjectId(id)}
    const result = await jobsCollections.deleteOne(filter);
    res.send(result)
   })

    // update a jobs

    app.patch("/update-job/:id",async(req,res) =>{
      const id = req.params.id;
      const jobData = req.body;
      const filter = {_id: new ObjectId(id)};
      const options = {upsert: true};
      const updateDoc = {
        $set: {
          ...jobData
        }
      }
      const result = await jobsCollections.updateOne(filter,updateDoc,options)
      res.send(result)
    })
   
  
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    //await client.close();
  }
}
run().catch(console.dir);



app.get('/', (req, res) => {
  res.send('Hello Developer!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})