const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ Correct DB path
const DB_FILE = path.join(__dirname, "_data", "db.json");

// 🔹 Helper functions
const readData = () => {
  const data = fs.readFileSync(DB_FILE);
  return JSON.parse(data);
};

const writeData = (data) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// ==============================
// ✅ GET ALL CONTACTS (with filter)
// ==============================
app.get("/contacts", (req, res) => {
  const data = readData();

  let contacts = data.contacts;

  // filter by userId (optional)
  if (req.query.userId) {
    contacts = contacts.filter(
      (c) => c.userId == req.query.userId
    );
  }

  res.json(contacts);
});

// ==============================
// ✅ GET SINGLE CONTACT
// ==============================
app.get("/contacts/:id", (req, res) => {
  const data = readData();

  const contact = data.contacts.find(
    (c) => c.id == req.params.id
  );

  if (!contact) {
    return res.status(404).json({ message: "Contact not found" });
  }

  res.json(contact);
});

// ==============================
// ✅ CREATE CONTACT
// ==============================
app.post("/contacts", (req, res) => {
  const data = readData();

  const newContact = {
    id: Date.now().toString(),
    ...req.body,
  };

  data.contacts.push(newContact);
  writeData(data);

  res.status(201).json(newContact);
});

// ==============================
// ✅ UPDATE CONTACT
// ==============================
app.patch("/contacts/:id", (req, res) => {
  const data = readData();

  const index = data.contacts.findIndex(
    (c) => c.id == req.params.id
  );

  if (index === -1) {
    return res.status(404).json({ message: "Contact not found" });
  }

  data.contacts[index] = {
    ...data.contacts[index],
    ...req.body,
  };

  writeData(data);

  res.json(data.contacts[index]);
});

// ==============================
// ✅ DELETE CONTACT
// ==============================
app.delete("/contacts/:id", (req, res) => {
  const data = readData();

  const filtered = data.contacts.filter(
    (c) => c.id != req.params.id
  );

  data.contacts = filtered;
  writeData(data);

  res.json({ message: "Deleted successfully" });
});

// ==============================
// ✅ ROOT TEST
// ==============================
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// ==============================
// ✅ START SERVER
// ==============================
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});