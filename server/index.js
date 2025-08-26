
const express = require("express");
const connectDb = require("./config/Connection_db");
const Registeration = require("./models/registerationModel");
const ExpoDetails = require("./models/expoDetails");
const path = require("path");
const { request } = require("http");
const cors = require("cors");
const bcrypt = require("bcrypt");

connectDb();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/register", async (request, response) => {
    try {
        const { role, name, email, password } = request.body;

        const hashPassword = await bcrypt.hash(password, 10);

        await Registeration.insertOne({ role, name, email, password: hashPassword });

        response.status(200).send({ message: "User Registered Successfully" });
    } catch (err) {
        console.log(err);
        response.status(500).send({ message: "Error registering user" });
    }
});


app.post("/login", async (request, res) => {

    try {
        const { email, password } = request.body;
        const registeredUser = await Registeration.findOne({ email: email });
        console.log(registeredUser);

        if (registeredUser) {
            const isMatch = await bcrypt.compare(password, registeredUser.password);
            if (isMatch) {
                res.status(200).send({ message: "Logged in successfully", registeredUser });
            }
            else {
                res.status(200).send({ message: "Incorrect Credentials" });
            }
        }

        else {
            res.status(200).send({ message: "User don't exist" });
        }
    } catch (error) {
        console.log(error);
    }
})



app.post("/addExpoDetails", async (request, response) => {

    try {

        const { title, date, location, description, theme } = request.body;
        await ExpoDetails.create({
            expo_title: title,
            expo_date: date,
            expo_location: location,
            expo_description: description,
            expo_theme: theme
        });
        response.status(200).send({ message: "Expo Details Added Successfully" });
    } catch (error) {
        console.log(error);
        response.status(500).send({ message: "Error adding expo details" });
    }
});


app.get("/getExpoDetails", async (request, response) => {

    try {
        const expoDetails = await ExpoDetails.find();
        response.status(200).json({ expoDetails });

    } catch (error) {
        console.log(error);
        response.status(500).send({ message: "Error fetching expo details" });
    }

});

app.put("/updateExpo/:id", async (request, response) => {
    try {
        const id = request.params.id;
        const { updatedExpo } = request.body;  

        await ExpoDetails.updateOne({ _id: id }, {
            
            expo_title: updatedExpo.title,
            expo_date: updatedExpo.date,
            expo_location: updatedExpo.location,
            expo_description: updatedExpo.description,
            expo_theme: updatedExpo.editTheme
        
        });
        response.status(200).send({ message: "Expo Details Updated Successfully" });

    } catch (error) {
        console.log(error);
        response.status(500).send({ message: "Error updating expo details" });
    }
})


app.delete("/deleteExpo/:id", async (request, response) => {
    try {
        const id = request.params.id;
        await ExpoDetails.deleteOne({ _id: id });
        response.status(200).send({ message: "Expo Details Deleted Successfully" });
    } catch (error) {
        console.log(error);

    }
})

app.listen(2000, () => {
    console.log("Server Started");
})
