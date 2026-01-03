#!/usr/bin/env node
/**
 * GitHub Webhook Handler for auto-deployment
 * Run: node webhook-handler.js
 * Port: 9000 (configure in GitHub webhook settings)
 */

const http = require("http");
const crypto = require("crypto");
const { execSync } = require("child_process");

const PORT = process.env.WEBHOOK_PORT || 9000;
const SECRET = process.env.WEBHOOK_SECRET || "your-webhook-secret";
const DEPLOY_SCRIPT = "/var/www/binhvuong.vn/deploy/deploy.sh";

function verifySignature(payload, signature) {
  const hmac = crypto.createHmac("sha256", SECRET);
  const digest = "sha256=" + hmac.update(payload).digest("hex");
  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(digest));
}

const server = http.createServer((req, res) => {
  if (req.method !== "POST" || req.url !== "/webhook") {
    res.writeHead(404);
    res.end("Not Found");
    return;
  }

  let body = "";
  req.on("data", (chunk) => (body += chunk));
  req.on("end", () => {
    const signature = req.headers["x-hub-signature-256"];

    if (!signature || !verifySignature(body, signature)) {
      console.log("Invalid signature");
      res.writeHead(401);
      res.end("Unauthorized");
      return;
    }

    try {
      const payload = JSON.parse(body);

      // Only deploy on push to master
      if (payload.ref === "refs/heads/master") {
        console.log(`Deploying commit: ${payload.head_commit?.message}`);
        execSync(`bash ${DEPLOY_SCRIPT}`, { stdio: "inherit" });
        res.writeHead(200);
        res.end("Deployed");
      } else {
        res.writeHead(200);
        res.end("Ignored (not master branch)");
      }
    } catch (err) {
      console.error("Deploy error:", err);
      res.writeHead(500);
      res.end("Deploy failed");
    }
  });
});

server.listen(PORT, () => {
  console.log(`Webhook handler listening on port ${PORT}`);
});
