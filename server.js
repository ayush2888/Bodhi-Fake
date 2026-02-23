const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());


// FAKE SEMICONDUCTOR NEWS DATA

const semiconductorNews = [

{
company:"TSMC",
title:"TSMC expands 3nm production capacity in Taiwan",

image:"https://images.unsplash.com/photo-1581091870627-3c7e5c8c6f89",

summary:
"TSMC announced expansion of its advanced 3nm fabrication facilities to meet growing global AI chip demand."
},

{
company:"Intel",
title:"Intel delays Ohio semiconductor fab project",

image:"https://images.unsplash.com/photo-1550751827-4bd374c3f58b",

summary:
"Intel has postponed construction timelines citing supply chain adjustments and cost optimization strategies."
},

{
company:"Nvidia",
title:"Nvidia unveils next-generation AI GPU architecture",

image:"https://images.unsplash.com/photo-1518779578993-ec3579fee39f",

summary:
"Nvidia introduced a new GPU platform focused on accelerating AI training workloads across enterprise environments."
},

{
company:"Samsung",
title:"Samsung invests $10B into advanced chip manufacturing",

image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8",

summary:
"Samsung Electronics plans major investment into semiconductor fabs targeting high-performance memory chips."
}

];


// API ROUTE

app.get("/news",(req,res)=>{

res.json({
status:"success",
total: semiconductorNews.length,
data: semiconductorNews
});

});


// PORT (Render needs this)

const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{

console.log(`Server running on ${PORT}`);

});