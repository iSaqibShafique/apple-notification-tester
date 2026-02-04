require("dotenv").config();
const jwt = require("jsonwebtoken");
const fs = require("fs");
const axios = require("axios");
const path = require("path");

// Load values from environment variables
const issuerId = process.env.ISSUER_ID;
const keyId = process.env.KEY_ID;
const bundleId = process.env.BUNDLE_ID;
const privateKeyPath =
  process.env.PRIVATE_KEY_PATH || "./AuthKey_24NA7TM332.p8";

// Validate required environment variables
if (!issuerId || !keyId || !bundleId) {
  console.error("❌ Error: Missing required environment variables.");
  console.error(
    "Please ensure ISSUER_ID, KEY_ID, and BUNDLE_ID are set in your .env file.",
  );
  process.exit(1);
}

// Check if private key file exists
if (!fs.existsSync(privateKeyPath)) {
  console.error(
    `❌ Error: Private key file not found at path: ${privateKeyPath}`,
  );
  console.error(
    "Please check the path or update PRIVATE_KEY_PATH in your .env file.",
  );
  process.exit(1);
}

// Read Apple API private key
const privateKey = fs.readFileSync(privateKeyPath);

// Generate JWT
const token = jwt.sign(
  {
    iss: issuerId,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 1200, // 20 minutes
    aud: "appstoreconnect-v1",
    bid: bundleId,
  },
  privateKey,
  {
    algorithm: "ES256",
    header: { alg: "ES256", kid: keyId, typ: "JWT" },
  },
);

console.log("Generated JWT:", token);

// Determine API URL (Sandbox or Production)
// Note: Test notifications are usually sent to the sandbox environment first.
const isSandbox = process.env.IS_SANDBOX !== "false"; // Default to true
const apiUrl = isSandbox
  ? "https://api.storekit-sandbox.itunes.apple.com/inApps/v1/notifications/test"
  : "https://api.storekit.itunes.apple.com/inApps/v1/notifications/test";

console.log(
  `Sending test notification to ${isSandbox ? "Sandbox" : "Production"} API...`,
);

// Test Notification API call
axios
  .post(
    apiUrl,
    {}, // Body is empty for this endpoint
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    },
  )
  .then((res) => {
    console.log("✅ Test notification sent successfully!");
    console.log("Response:", JSON.stringify(res.data, null, 2));
  })
  .catch((err) => {
    console.error("❌ Error sending notification:");
    if (err.response) {
      console.error("Status:", err.response.status);
      console.error("Data:", JSON.stringify(err.response.data, null, 2));
    } else {
      console.error("Message:", err.message);
    }
  });
