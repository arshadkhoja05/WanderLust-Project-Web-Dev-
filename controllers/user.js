const User = require("../models/user.js")

module.exports.renderSignUpForm = (req,res)=>{
    res.render("users/signup.ejs");
}

module.exports.renderLogInForm =  (req,res)=>{
    res.render("users/login.ejs");
}

module.exports.logIn= async(req,res)=>{
   req.flash("success","Welcome to Wanderlust!"); 
   res.redirect(res.locals.redirectUrl || "/listings");
}

module.exports.logOut = (req,res,next)=>{
    req.logout((err)=>{
        if(err){
        return next(err)
        }
        req.flash("success", "you are logged out now!")
        res.redirect("/listings");
    })
}

module.exports.signUp = async (req, res)=>{

    try{
    let { username, password, email} = req.body;
    const newUser = new User({email, username});
    const registeredUser = await User.register(newUser,password);  
    console.log(registeredUser);
    req.login(registeredUser, (err)=>{
        if(err){
            return next(err)
        }
        req.flash("success", "Welcome to wanderlust!"); 
        res.redirect("/listings"); 
    })
    }
    catch(e){
        req.flash("error", e.message);
        res.redirect("/signup");
    }
}