const express = require("express");
require("dotenv").config();
const jwt = require("jsonwebtoken");
const admin = require("firebase-admin");

const cors = require("cors");

const testDB = admin.initializeApp(
  {
    credential: admin.credential.cert({
      type: "service_account",
      project_id: "newproject-one",
      private_key_id: "ff40b7e6abf3a397d17fb6f1e47c71a7667c08c6",
      private_key:
        "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCg6L31lj9XkAZi\n5yJB8MRD7Qx4GrKIB0dquXK/eM4yYJE3U4HeitcPp1lOhCWXwKYJYiS7Y8UqGNfD\nHZGHsLbBj0bpLeodZO28q9F6H/jLcWJu5zVEQpBvQ/PRXWGf1tKtrfCDma5ux/0m\nZbfop/YJIWldIWnZByLH31h/x4r74GZRPyIToMZ/3sN1tZVuEBZ12NrlqszvDLg7\nRsqZsm37S1b8OgUb7EvbgVSmhOTL+6013MWvaxwALxzAE1+eZiR0iKwd+poY57Dd\nPnznYmXl6ej1zBKQwci7L52LO4oYsaw1zERTBRh5fA/1FQZKpvukXGJ3ZOpAAkgn\nyT10OuBXAgMBAAECggEATHatJlISoaKQVlltnxYxvfGclkphgmCrIF0l2TUoDypy\nd28YbM9faVHmD3iegKGMhTL9L4s2u0144oBfkrJ39j0GvnISKYu3qYugjL86tDqa\nQwdd+aUEC8unxlrwtEsabGwWugLCsGQauS9nGIkQUsBs2FOzf+1zKrXI0VfahNwZ\nYuZ63tAvtm+jDG03nBC8XgWYd/Tdki+dcLXA4P+kyjv4SAkYerH/Yd8NqWHyTqHI\nmuzyV542Pl5kV+aY6nQIC+RJWil1y8XGWaO2flB5StUnFGQiEljBJIwuNGHadLxr\nWS2KidFzSQd91rjlCy5St1471sdpnOXcFVoCqrxTwQKBgQDbsV0N9F6DxFGw4Ev8\n+7iOGUERPTmwazp/ErVujC/UVhxw9pebkwF3EByfQHkeSpqMWwCxC4OBZ5rIEgIl\nhtGMn4ZiLmp1c8raObEnJnVgCJ1C2OZVCcCDJ+UP27YKxWQWuRVynt2J6EBYot+Q\nW3JMlYp3GUxKlI/c7sg9JFpGtwKBgQC7gGSRLDrRLsDnpB27QbNSzzcGPGS8WNYl\nuS7pB8KN/XYY4Ugmm64TU4Py8HOqBqsXXPBfvB/6kdVrlkuM5KpQmM9hIzhRx6Yl\nkLgep1yKZ0/fNJ53xoYBtRTi27AWV1DFzN6jzsV9XeiUIQFWsn0g+adN8YW+MEW7\n+cP7oO2TYQKBgFpdeSY9RwcyIFv91qPHsqEYeDAsG+eaI6STQHepSB8yEF7Sv4ep\njye3Q96peWhhTXLAF+e7EauPvxXeem2PJ/CMyYznBLktGNpscpbk9dC7mlwdtZhy\n+3G3XjwIpreFe+bw2IaeHAgWtSkATa8mPjyMIjlc+YmP1CEPQuQLaOq/AoGAViCs\nEWNXwS7QvZbNcW7EiI1WoS6stze3Zqyht7kwzThYPyV8lv97/rSmL7nz524YuSqf\n39nydo72kez/10BSW6NV3zDmdepXj3nimXIXOBwsvELXZ/1xIOelKG/xetGw8Ksi\nuewJG4U/iIuAqepjP/ptt4fx/2L9JVOdisBpYQECgYEA0fLeiIGwwYbs5bh6t3gf\nlpmO/O5bdiBgR6EOYZ+P14tpLl7v3YhOhJtQTKa0fZhoAuSe85tzUq09ll/lKoLH\njb+Irz3BGvEpAc5LiAKVXBi/5Nxs3r+7oK0ZyoNykTN1Gg3x3HYkieLYc1v8zNLE\nkrdhQHnpG1ehx15l6p6V9Tw=\n-----END PRIVATE KEY-----\n",
      client_email:
        "firebase-adminsdk-fbsvc@newproject-one.iam.gserviceaccount.com",
      client_id: "116444807421687126018",
      auth_uri: "https://accounts.google.com/o/oauth2/auth",
      token_uri: "https://oauth2.googleapis.com/token",
      auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
      client_x509_cert_url:
        "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-fbsvc%40newproject-one.iam.gserviceaccount.com",
      universe_domain: "googleapis.com",
    }),
  },
  "testDB"
);

const db = testDB.firestore();
const app = express();
const allowedOrigins = ["http://localhost:5173", "http://localhost:3000"];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true); // allow non-browser requests (e.g., Postman)
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

// Parse JSON request bodies
app.use(express.json());

// =====-=-=-=-==--=-=-=-=

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];
  console.log("token", token);
  console.log("key", process.env.JWT_SECRET);
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Secret", process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token expired" });
    }
    return res.status(401).json({ message: "Invalid token" });
  }
};

app.use((req, res, next) => {
  if (req.path === "/login") return next();
  authMiddleware(req, res, next);
});
app.post("/login", async (req, res) => {
  console.log("gettt");
  try {
    const { number, password } = req.body;
    console.log(req.body);
    if (!number || !password) {
      return res
        .status(400)
        .json({ message: "Number and password are required" });
    }

    // Query Firestore USER collection for exact match
    const snapshot = await db
      .collection("USERS")
      .where("NUMBER", "==", number)
      .where("PASSWORD", "==", password)
      .limit(1)
      .get();

    if (snapshot.empty) {
      console.log("nottt");
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const userDoc = snapshot.docs[0].data();

    const token = jwt.sign(
      { id: userDoc.ID, name: userDoc.NAME, number: userDoc.NUMBER },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res.json({
      message: "Login successful",
      token,
      expiresIn: "1 hour",
    });
  } catch (err) {
    console.log("error");
    console.error("Login error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

app.post("/add-task", authMiddleware, async (req, res) => {
  try {
    const { name, image } = req.body;

    if (!name || !image) {
      return res.status(400).json({ message: "Name and image are required" });
    }

    const docId = Date.now().toString();

    await db.collection("BLOB").doc(docId).set({
      NAME: name,
      IMAGE: image,
    });

    return res.status(201).json({
      message: "Task added successfully",
      id: docId,
    });
  } catch (err) {
    console.error("Error:", err);
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
});

app.get("/list-task", authMiddleware, async (req, res) => {
  try {
    const snapshot = await db.collection("BLOB").get();

    if (snapshot.empty) {
      return res.status(200).json([]);
    }

    const result = snapshot.docs.map((doc) => {
      const data = doc.data();

      return {
        id: doc.id,
        ...data,
        // Convert Firestore Blob to Base64 (important)
        fileBlob: data.fileBlob
          ? data.fileBlob.toBuffer().toString("base64")
          : null,
      };
    });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/edit-task", authMiddleware, async (req, res) => {
  try {
    const { id, name, image } = req.body;

    if (!id) {
      return res.status(400).json({ message: "Task ID is required" });
    }

    if (!name || !image) {
      return res.status(400).json({ message: "Name and image are required" });
    }

    const docRef = db.collection("BLOB").doc(id);
    const docSnap = await docRef.get();

    if (!docSnap.exists) {
      return res.status(404).json({ message: "Task not found" });
    }

    await docRef.update({
      NAME: name,
      IMAGE: image,
    });

    return res.status(200).json({
      message: "Task updated successfully",
      id,
    });
  } catch (err) {
    console.error("Error:", err);
    return res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
});

app.delete("/delete-task", authMiddleware, async (req, res) => {
  try {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({
        message: "Task ID is required",
      });
    }

    const docRef = db.collection("BLOB").doc(id);
    const docSnap = await docRef.get();

    if (!docSnap.exists) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    await docRef.delete();

    return res.status(200).json({
      message: "Task deleted successfully",
      id,
    });
  } catch (err) {
    console.error("Delete error:", err);
    return res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
