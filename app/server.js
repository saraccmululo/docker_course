const express = require("express");
const path = require("path");
const fs = require("fs");
const MongoClient = require("mongodb").MongoClient;
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Use environment variables for Mongo connection
const mongoUrl = process.env.MONGO_URL; // from docker-compose
const databaseName = process.env.DATABASE_NAME; // from docker-compose
const mongoClientOptions = { useNewUrlParser: true, useUnifiedTopology: true };

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/profile-picture", (req, res) => {
  const img = fs.readFileSync(path.join(__dirname, "images/profile-1.jpg"));
  res.writeHead(200, { "Content-Type": "image/jpg" });
  res.end(img, "binary");
});

app.post("/update-profile", (req, res) => {
  const userObj = req.body;

  MongoClient.connect(mongoUrl, mongoClientOptions, (err, client) => {
    if (err) throw err;

    const db = client.db(databaseName);
    userObj["userid"] = 1;

    const myquery = { userid: 1 };
    const newvalues = { $set: userObj };

    db.collection("users").updateOne(
      myquery,
      newvalues,
      { upsert: true },
      (err) => {
        if (err) throw err;
        client.close();
        res.send(userObj); // send response after DB update
      },
    );
  });
});

app.get("/get-profile", (req, res) => {
  MongoClient.connect(mongoUrl, mongoClientOptions, (err, client) => {
    if (err) throw err;

    const db = client.db(databaseName);
    const myquery = { userid: 1 };

    db.collection("users").findOne(myquery, (err, result) => {
      if (err) throw err;
      client.close();
      res.send(result || {});
    });
  });
});

app.listen(3000, () => {
  console.log("App listening on port 3000!");
});
