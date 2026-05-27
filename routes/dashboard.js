const express = require("express");
const db = require("../config/db");
const {
    ensureAuthenticated
} = require("../middleware/auth");

const router = express.Router();


// Dashboard page
router.get(
    "/dashboard",
    ensureAuthenticated,
    (req, res) => {

        db.query(
            "SELECT * FROM employees",
            (err, employees) => {

                if (err) {
                    console.log(err);
                    return res.send("Database Error");
                }

                res.render(
                    "dashboard",
                    {
                        user: req.session.user,
                        employees: employees
                    }
                );

            }
        );

    }
);


// Add employee
router.post(
    "/addEmployee",
    ensureAuthenticated,
    (req, res) => {

        const { name, role } = req.body;

        db.query(
            "INSERT INTO employees(name, role) VALUES(?, ?)",
            [name, role],
            (err, result) => {

                if (err) {
                    console.log(err);
                    return res.send("Insert Error");
                }

                res.redirect("/dashboard");

            }
        );

    }
);


// Delete employee
router.get(
    "/deleteEmployee/:id",
    ensureAuthenticated,
    (req, res) => {

        db.query(
            "DELETE FROM employees WHERE id=?",
            [req.params.id],
            (err, result) => {

                if (err) {
                    console.log(err);
                    return res.send("Delete Error");
                }

                res.redirect("/dashboard");

            }
        );

    }
);


module.exports = router;