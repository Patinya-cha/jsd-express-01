import express from "express";
import cors from "cors";

const app = express();

const corsOptions = {
  orign: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
  ],
};

app.use(cors(corsOptions));

app.use(cors());
//install middleware.json
app.use(express.json());

//Route 1 to handle GET request
app.get("/", (req, res) => {
  res.send("Hello React, I am your server!");
});

let members = [];
//Route 2 (endpoint) to handle POST requests to create a new member
app.post("/members", (req, res) => {
  const { name, lastname, position } = req.body;

  
  const newMember = {
    id: String(members.length + 1),
    name: name,
    lastname: lastname,
    position: position,
  };

  members.push(newMember);

  res.status(201).json(newMember);
});

//Route 3 to handle GET requsest to read members
app.get("/members", (req, res) => {
  res.status(200).json(members);
});

//Router 4 to handle DELETE reqests to delete a member
app.delete("/members/:id", (req, res) => {
  const memberId = req.params.id;

  const memberIndex = members.findIndex((member) => member.id === memberId);

  if (memberIndex !== -1) {
    members.splice(memberIndex, 1);
    res.status(200).send(`Member with ID ${memberId} deleted!`);
  } else {
    res.status(404).send("Member not found!");
  }
});

//Router 5 to handle PUT request to update a member
app.put("/members/:id", (req, res) => {
  const memberId = req.params.id;

  const { name, lastname, position } = req.body;

  const member = members.find((m) => m.id === memberId);

  if (member) {
    if (name !== undefined) member.name = name;
    if (lastname !== undefined) member.lastname = lastname;
    if (position !== undefined) member.position = position;

    res.status(200).json(member);
  } else {
    res.status(404).send("Member not found!");
  }
});

const PORT = 3000;
//monitoring for contact
app.listen(PORT, () => {
  console.log(`Sever runnung on port ${PORT} ✅🙌`);
});
