// import express from "express";
// const app1=express();
// import axios from "axios"

// app1.get("/api/products",async (req,res)=>{
//     const fdata=await axios("https://fakestoreapi.com/products");
//     const ofdata= await fdata.data;
//     res.send(ofdata);
// res.send(ofdata);
// });

// app1.listen(3000,()=>{
//     console.log("listening on port 3000")
// })
import cors from "cors";
import express from "express";
const app1 = express();
app1.use(cors());
import axios from "axios";

app1.get("/api/products", async (req, res) => {
    const fdata = await axios("https://fakestoreapi.com/products");
    const ofdata = fdata.data;
    res.send(ofdata);
});

app1.listen(3000, () => {
    console.log("listening on port 3000");
});
