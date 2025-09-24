import express from "express";
import fs from "fs";

const app = express();
const PORT = 3000;

// Example pool of random dog names
const dogNames = [
  "Buddy",
  "Luna",
  "Max",
  "Bella",
  "Charlie",
  "Daisy",
  "Milo",
  "Sadie",
  "Cooper",
  "Bailey",
  "Poseidon",
  "Abbie",
  "Fifi"
];
const dbFile = "./dog-db.json";

// Utility: Read database file or return empty array
function readDatabase() {
  if (!fs.existsSync(dbFile)) {
    return [];
  }
  const data = fs.readFileSync(dbFile, "utf-8");
  return JSON.parse(data);
}

// Utility: Write to database file
function writeDatabase(data) {
  fs.writeFileSync(dbFile, JSON.stringify(data, null, 2));
}

// Enable JSON parsing for incoming requests
app.use(express.json());

// Define a GET route for "/"
app.get("/greet", (req, res) => {
  res.send("hello");
});


// POST route to greet by name
app.post("/dog", (req, res) => {
  try {
    const { name, age, weight, isFloofer, breed } = req.body;

    if (!name || !age || !weight || isFloofer === undefined || !breed) {
      throw new Error('invalid input')
    }

    const dogs = readDatabase();


    const dogEntry = {
      id: dogs.length + 1,
      name,
      age,
      weight,
      breed,
      isFloofer,
      createdAt: new Date()
    };


    dogs.push(dogEntry);
    writeDatabase(dogs);

    res.status(201).json({
      message: "Dog added successfully!",
      dog: dogEntry
    });

  } catch (error) {
    console.error("Error fetching dog:", error);
    res.status(400).json({ error: error.message });
  }
});


// Define a GET route for "/"
app.get("/dog", async (req, res) => {
  try {
    // const response = await fetch('https://dog.ceo/api/breeds/image/random');

    // const data = await response.json();

    const { name, age, weight, isFloofer, breed } = req.body;

    // const randomDogName = dogNames[Math.floor(Math.random() * dogNames.length)];

    // const isFloofer = Math.random() > 0.5;
    // const isChown = !isFloofer;
    // const age = Math.floor(Math.random() * 12);
    // const weight = Math.round(Math.random() * 300 * 100) / 100;

    // if (!randomDogName) {
    //   throw new Error('Failed to fetch random dog name');
    // }

    res.json({
      message: data.message,
      name: randomDogName,
      isChown,
      isFloofer,
      age,
      weight,
      status: data.status
    });

  }
  catch (error) {
    console.error("Error fetching dog:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET a single dog by id
app.get("/dogs", (req, res) => {
  try {
    const dogs = readDatabase();

    console.log(req.query)
    const { name } = req.query;
    const dog = dogs.find(d => d.name === name);

    if (!dog) {
      return res.status(404).json({ error: "Dog not found" });
    }

    res.json(dog);
  } catch (error) {
    console.error("Error reading dog:", error);
    res.status(500).json({ error: "Failed to read dog" });
  }
});

// UPDATE
app.patch("/dogs", (req, res) => {
  const { name } = req.query; // comes from ?name=Poseidon
  const updates = req.body;

  const dogs = readDatabase();
  const index = dogs.findIndex((dog) => dog.name === name);

  if (index === -1) {
    return res.status(404).json({ error: `Cannot update dog ${name}` });
  }

  dogs[index] = { ...dogs[index], ...updates };
  writeDatabase(dogs);

  res.json(dogs[index]);
});

app.delete("/dogs", (req, res) => {
  const { name } = req.query;
  let dogs = readDatabase();

  const index = dogs.findIndex((dog) => dog.name === name);

  if (index === -1) {
    return res.status(404).json({ error: `Dog ${name} not found` });
  }

  const deletedDog = dogs[index];
  dogs.splice(index, 1); // remove from array
  writeDatabase(dogs);

  res.json({
    message: `Dog ${name} deleted successfully`,
    deleted: deletedDog
  });
});


// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
