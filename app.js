import { MongoClient, ObjectId } from "mongodb"; // We install using npm install mongodb

// Connection URI from MongoDB Atlas
const uri =
  "mongodb+srv://everton_db_user:Ev3rt00n!@cluster0.htwxt5c.mongodb.net/?appName=Cluster0";

// Create a new MongoClient instance
const client = new MongoClient(uri);

// Get all students
const getStudents = async () => {
  const dataBase = client.db("Sr2026");
  const studentsCollection = dataBase.collection("students");

  // Fetch all students from the collection in MongoDB
  const students = await studentsCollection.find({}).toArray();

  for (const student of students) {
    console.log(student);
  }
};

// Get a single student by ID
const getStudent = async (id) => {
  try {
    const dataBase = client.db("Sr2026");
    const studentsCollection = dataBase.collection("students");
    const query = { _id: new ObjectId(id) };
    const student = await studentsCollection.findOne(query);
    if (student) {
      console.log(student);
    } else {
      console.warn(`Student with id ${id} not found`);
    }
  } catch (error) {
    console.error("Error fetching student:", error);
  }
};

// Insert a single student
const insertStudent = async (student) => {
  try {
    const dataBase = client.db("Sr2026");
    const studentsCollection = dataBase.collection("students");
    const result = await studentsCollection.insertOne(student);

    if (result) {
      console.log(`New student inserted with id: ${result.insertedId}`);
      await getStudents();
    } else {
      console.warn("Failed to insert student");
    }
  } catch (error) {
    console.error("Error inserting student:", error);
  }
};

// Insert a array of students
const insertStudents = async (students) => {
  try {
    const dataBase = client.db("Sr2026");
    const studentsCollection = dataBase.collection("students");

    const result = await studentsCollection.insertMany(students);
    // const options = { ordered: false }; // Continue inserting even if some documents fail
    // const result = await studentsCollection.insertMany(students, options);

    console.log(`${result.insertedCount} students were inserted.`);
    await getStudents();
  } catch (error) {
    console.error("Error inserting multiple students:", error);
  }
};

const updateStudent = async (student) => {
  try {
    // To be implemented
    const dataBase = client.db("Sr2026");
    const studentsCollection = dataBase.collection("students");

    const filter = { _id: student._id };
    const update = { $set: student };

    const result = await studentsCollection.updateOne(filter, update);

    console.log(
      `${result.matchedCount} document(s) matched the filter, updated ${result.modifiedCount} document(s)`
    );

    await getStudent(student._id);
  } catch (error) {
    console.log(error);
  }
};

const deleteStudent = async (student) => {
  try {
    const dataBase = client.db("Sr2026");
    const studentsCollection = dataBase.collection("students");

    const filter = { _id: student._id };

    const result = await studentsCollection.deleteOne(filter);

    //const resultAll = await studentsCollection.deleteMany();

    if (result.deletedCount === 1) {
      console.log(`Student with id ${student._id} deleted successfully`);
    } else {
      console.log(`No student found with id ${student._id}`);
    }

    await getStudents();
  } catch (error) {
    console.log(error);
  }
};

const main = async () => {
  try {
    // Connect the client to the server
    await client.connect();

    console.log("******  ALL STUDENTS  ******");
    await getStudents();

    console.log("******  SINGLE STUDENT  ******");
    await getStudent("6912056a708f6f8bcbc30771");

    console.log("******  SINGLE STUDENT THAT NOT EXISTS  ******");
    await getStudent("6912056a708f6f8bcbc30772X");

    console.log("******  INSERT STUDENT  ******");
    const newStudent = {
      firstNamwe: "Jack",
      lastName: "Smith",
      middleinitial: "A",
      age: 22,
      major: "Computer Science",
      dob: new Date("2002-05-15"),
    };
    await insertStudent(newStudent);

    ////////////////////////////////////////////////////
    console.log("******  INSERT MULTIPLE STUDENTS  ******");
    await insertStudents([
      {
        firstName: "Emily",
        lastName: "Davis",
        dob: new Date("2003-03-22"),
      },
      {
        firstName: "Clark",
        lastName: "Kent",
        superPowers: "Flight, Super Strength",
        age: "unknown",
      },
      {
        firstName: "Liu",
        lastName: "PrKangnce",
        martialArts: [
          {
            art: "Karate",
            discipline: "Shotokan",
          },
        ],
        age: "unknown",
      },
    ]);

    console.log("******  UPDATE STUDENTS  ******");
    const studentId = new ObjectId("691204df708f6f8bcbc30770");

    let student = {
      _id: studentId,
      firstName: "Snaker",
      lastName: "Plisskan",
    };
    await updateStudent(student);

    console.log("******  DELETE STUDENTS  ******");
    await deleteStudent(student);
  } catch (error) {
    console.error("Error in main:", error);
  } finally {
    // Close the connection
    await client.close();
    console.log("Connection to MongoDB closed");
  }
};

main();
