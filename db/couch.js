require('dotenv').config();
const nano = require("nano");

// Support both older variable names (COUCH_URL/COUCH_USER/COUCH_PASS/COUCH_DB)
// and the newer split variables (COUCHDB_PROTOCOL/COUCHDB_HOST/COUCHDB_PORT/COUCHDB_USERNAME/COUCHDB_PASSWORD/COUCHDB_DB).
const COUCH_URL = process.env.COUCH_URL || null;
const COUCH_USER = process.env.COUCH_USER || process.env.COUCHDB_USERNAME || process.env.COUCHDB_USER || null;
const COUCH_PASS = process.env.COUCH_PASS || process.env.COUCHDB_PASSWORD || process.env.COUCHDB_PASS || null;
const COUCH_DB = process.env.COUCH_DB || process.env.COUCHDB_DB || process.env.COUCHDB_DATABASE || "gowtham";

let finalUrl = COUCH_URL;
if (!finalUrl) {
  const protocol = process.env.COUCHDB_PROTOCOL || 'http';
  const host = process.env.COUCHDB_HOST || process.env.COUCH_HOST || null;
  const port = process.env.COUCHDB_PORT || process.env.COUCH_PORT || null;

  if (!host) {
    throw new Error("COUCH_URL or COUCHDB_HOST (or COUCH_HOST) environment variable must be set");
  }

  const hostPort = port ? `${host}:${port}` : host;
  if (COUCH_USER && COUCH_PASS) {
    finalUrl = `${protocol}://${encodeURIComponent(COUCH_USER)}:${encodeURIComponent(COUCH_PASS)}@${hostPort}`;
  } else {
    finalUrl = `${protocol}://${hostPort}`;
  }
}

const nanoOptions = finalUrl.includes("@")
  ? { url: finalUrl }
  : { url: finalUrl, auth: { username: COUCH_USER, password: COUCH_PASS } };

const couch = nano(nanoOptions);

const usersDB = couch.db.use(COUCH_DB);

module.exports = { usersDB };
