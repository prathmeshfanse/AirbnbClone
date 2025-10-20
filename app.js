const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Listing = require("./models/listing.js");
const path = require('path');
const { console } = require('inspector');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
const Review = require("./models/reviews.js");
const { error } = require('console');
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require('./routes/user.js');

main()
    .then(() => {
        console.log('Database connected');
    })
    .catch(err => {
        console.log('Database connection error', err);
    });

//create db
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wonderlust');
}

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, '/public')));

const sessionOptions ={
    secret: "mysupersecretcode",
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,//one week milisecond
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,//for security purpose(Cross Scripting attacks)
    }
};

app.get('/', (req, res) => {
    res.send('Hello, I am root');
});

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next) =>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});

app.get("/demouser",async(req,res) =>{
    let fakeUser = new User({
        email: "student@gmail.com",
        username: "delta-student"
    });

    let registeredUser = await User.register(fakeUser, "helloworld");
    res.send(registeredUser);
});

app.use("/listings",listingRouter);
app.use("/listings/:id/reviews",reviewRouter);
app.use("/", userRouter);

app.get('/testListing', wrapAsync(async (req, res) => {
    let sampleListing = new Listing({
        title: "My new villa",
        description: "A beautiful villa in the heart of the city",
        image: "",
        price: 2500,
        lcation: "Calangute, Goa",
        country: "India",
    });

    await sampleListing.save();
    console.log('Sample listing saved:');
    res.send('Successfully added a sample listing to the database');
})
);

//if above req. don't execute this request executes
// app.all(/.*/, (req, res, next) =>{
//     next(new ExpressError(404, "Page Not Found!"));     
// });

app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found!"));
});

app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong!" } = err;
    res.status(statusCode).render("error.ejs", { message });
    // //Prevent sending headers twice
    // if(res.headersSent){
    //     return next(err); 
    // }

    // res.status(statusCode).send(message);
    // console.error(err);
    // next(err);
});

app.listen(8080, () => {
    console.log('Server is running on port 8080');
});