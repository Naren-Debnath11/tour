const express=require("express")
const app=express();
const mongoose=require ("mongoose");
const Listing=require("./models/listing.js")
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname,"/public")));  

const MONGO_URL='mongodb://127.0.0.1:27017/wanderlust';
//Mongo connect
main().then(()=>{
    console.log("connected to DB");
}).catch((err)=>{
    console.log(err);
});

async function main() {
    await mongoose.connect(MONGO_URL);
}

app.get("/",(req,res)=>{
    res.send("app is working")
});
//index Route all files
app.get("/listings",async(req,res)=>{
    const allListing=await Listing.find({});
    res.render("listings/index.ejs",{allListing})
    });

//new Route
app.get("/listings/new", (req, res) => {
    res.render("listings/new.ejs");
});

//Show Route it work for specific route
app.get("/listings/:id", async (req, res) => {

    let { id } = req.params;

    const listing = await Listing.findById(id);

    res.render("listings/show.ejs", { listing });

});

//create Route
app.post("/listings",async(req,res)=>{
    // let{titile,description,image,price,country,location}=req.body;//alda process title:title
    const newlisting=new Listing(req.body.listing);
    await newlisting.save();
    res.redirect("/listings");

});
//edit Route
app.get("/listings/:id/edit",async(req,res)=>{
     let { id } = req.params;

    const listing = await Listing.findById(id);

    res.render("listings/edit.ejs",{listing})
});
//update Route
app.put("/listings/:id", async (req, res) => {

    let { id } = req.params;

    await Listing.findByIdAndUpdate(id,req.body.listing);

    res.redirect(`/listings/${id}`);
});

//Delete Route
app.delete("/listings/:id",async (req,res)=>{
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings")

});

//Reserve Route
app.post("/listings/:id/reserve", async (req, res) => {

    const { id } = req.params;

    const listing = await Listing.findById(id);

    const {
        checkIn,
        checkOut,
        totalAmount
    } = req.body;

    console.log("Booking Details");

    console.log("Listing ID:", id);
    console.log("Check In:", checkIn);
    console.log("Check Out:", checkOut);

    console.log("pricePerNight:", listing.price);

    console.log("Total Amount:", totalAmount);

    res.render("listings/reserve.ejs", { listing });

});
//Booked Route
app.get("/listings/:id/reserve/booked", (req, res) => {

    res.render("listings/booked.ejs")

});

// //test data
// app.get("/testListing", async (req, res) => {
//   let sampleListing = new Listing({
//     title: "My New Villa",
//     description: "By the beach",
//     price: 1200,
//     location: "Calangute, Goa",
//     country: "India",
//   });

//   await sampleListing.save();
//   console.log("sample was saved");
//   res.send("successful testing");
// });

app.listen(8080,()=>{
    console.log("app is listening")
})