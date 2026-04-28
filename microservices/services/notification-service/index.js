const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const port = process.env.PORT || 4005;

let isHealthy = true;
const eventLog = [];

app.use(express.json());
app.use(cors());

// Handle incoming events
const handleEvent = (event) => {
  const notification = {
    timestamp: new Date().toISOString(),
    type: event.type,
    message: ``,
    eventData: event,
  };

  if (event.type === "user.signup") {
    notification.message = `Welcome email sent to ${event.email}! Account created for ${event.name}.`;
    console.log(`📧 NOTIFICATION: ${notification.message}`);
  } else if (event.type === "user.login") {
    notification.message = `${event.email} logged in.`;
    console.log(`🔐 NOTIFICATION: ${notification.message}`);
  }

  eventLog.push(notification);
  if (eventLog.length > 100) eventLog.shift();
};

app.post("/events", (req, res) => {
  handleEvent(req.body || {});
  res.json({ success: true });
});

app.get("/", (req, res) => {
  res.json({ success: true, service: "notification-service" });
});

app.get("/health", (req, res) => {
  res.json({
    success: isHealthy,
    service: "notification-service",
    status: "http-events",
  });
});

app.get("/events", (req, res) => {
  res.json({ count: eventLog.length, events: eventLog });
});

app.listen(port, () => {
  console.log(`Notification service running on port ${port}`);
});
