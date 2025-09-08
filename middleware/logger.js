const axios = require("axios");

async function Log({ stack, level, package, message }, token) {
  // Allowed values
  const allowedStacks = ["backend"];
  const allowedLevels = ["debug", "info", "warn", "error", "fatal"];
  const allowedPackages = [
    "cache",
    "controller",
    "cron_job",
    "db",
    "domain",
    "handler",
    "repository",
    "route",
    "service",
  ];

  if (!allowedStacks.includes(stack)) {
    throw new Error(
      `Invalid stack: ${stack}. Allowed: ${allowedStacks.join(", ")}`
    );
  }
  if (!allowedLevels.includes(level)) {
    throw new Error(
      `Invalid level: ${level}. Allowed: ${allowedLevels.join(", ")}`
    );
  }
  if (!allowedPackages.includes(package)) {
    throw new Error(
      `Invalid package: ${package}. Allowed: ${allowedPackages.join(", ")}`
    );
  }

  try {
    const response = await axios.post(
      "http://20.244.56.144/evaluation-service/logs",
      {
        stack,
        level,
        package,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Failed to send log:", error.message);
    return null;
  }
}

module.exports = { Log };
