// server.js
const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const app = express();

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// Mock DB (replace with MongoDB/MySQL/Firebase in cloud)
let users = {};

// WebAuthn challenge (for demo)
function generateChallenge() {
  return Uint8Array.from("randomchallenge", c => c.charCodeAt(0));
}

// Register route
app.post("/register", (req, res) => {
  const challenge = generateChallenge();
  res.json({
    challenge,
    rp: { name: "Voting System" },
    user: {
      id: new Uint8Array(16),
      name: "user@example.com",
      displayName: "User"
    },
    pubKeyCredParams: [{ type: "public-key", alg: -7 }],
    authenticatorSelection: { authenticatorAttachment: "platform", userVerification: "required" },
    timeout: 60000,
    attestation: "direct"
  });
});

app.post("/register/complete", (req, res) => {
  users[req.body.id] = { registered: true };
  res.json({ success: true });
});

// Login route
app.post("/login", (req, res) => {
  const challenge = generateChallenge();
  res.json({
    challenge,
    allowCredentials: [],
    userVerification: "required",
    timeout: 60000
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
