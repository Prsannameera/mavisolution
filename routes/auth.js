const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../config/db");

const router = express.Router();


// Home Page
router.get("/", (req, res) => {
    res.render("index");
});


// Signup Page
router.get("/signup", (req, res) => {
    res.render("signup");
});


// Signup Submit
router.post("/signup", async (req, res) => {

    const { name, email, password } = req.body;

    try {

        const hashedPassword =
            await bcrypt.hash(password, 10);

        db.query(
            "INSERT INTO users(name,email,password) VALUES(?,?,?)",
            [name, email, hashedPassword],
            (err, result) => {

                if (err) {
                    console.log(err);
                    return res.send(
                        "Signup failed. Email may already exist."
                    );
                }

                // after signup go to login
                res.redirect("/login");

            }
        );

    } catch (error) {

        console.log(error);
        res.send("Signup Error");

    }

});


// Login Page
router.get("/login", (req, res) => {
    res.render("login");
});


// Login Submit
router.post("/login", (req, res) => {

    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email=?",
        [email],
        async (err, result) => {

            if (err) {
                console.log(err);
                return res.send("Login Error");
            }

            if (result.length === 0) {
                return res.send("User Not Found");
            }

            try {

                const validPassword =
                    await bcrypt.compare(
                        password,
                        result[0].password
                    );

                if (!validPassword) {
                    return res.send("Wrong Password");
                }

                // session store
                req.session.user = result[0];

                // go to dashboard
                res.redirect("/dashboard");

            } catch (error) {

                console.log(error);
                res.send("Password Compare Error");

            }

        }
    );

});


// Logout
router.get("/logout", (req, res) => {

    req.session.destroy(() => {

        res.redirect("/login");

    });

});


module.exports = router;