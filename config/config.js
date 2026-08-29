const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");

function resolveProjectPath(relativePath) {
  return path.join(ROOT, relativePath);
}

function readJsonFile(relativePath, fallback) {
  const file = resolveProjectPath(relativePath);

  try {
    if (!fs.existsSync(file)) return fallback;
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function writeJsonFile(relativePath, value) {
  const file = resolveProjectPath(relativePath);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(
    file,
    JSON.stringify(value, null, 2) + "\n",
    "utf8"
  );
}

module.exports = {
  ROOT,
  resolveProjectPath,
  readJsonFile,
  writeJsonFile
};
