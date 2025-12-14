const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.post("/ussd", (req, res) => {
  const { text } = req.body;
  let response = "";

  if (text === "") {
    response = `CON Welcome
1. View Services
2. Get Website Link`;
  } else if (text === "1") {
    response = `CON Services
1. Business Guide
2. Coding Guide`;
  } else if (text === "2") {
    response = `END Visit:
https://incrfuliza.netlify.app/`;
  } else {
    response = `END Invalid option`;
  }

  res.set("Content-Type", "text/plain");
  res.send(response);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("USSD server running"));
