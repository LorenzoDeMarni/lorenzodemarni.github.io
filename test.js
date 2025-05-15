const fs = require("fs");
const path = require("path");
const readline = require("readline");

const assetDir = "./images"; // <- update if needed
const sourceDirs = ["./", "./css", "./js"]; // <- update if needed

const isAssetUsed = (filename, sources) => {
  return sources.some(content => content.includes(filename));
};

const getAllAssets = dir =>
  fs.readdirSync(dir).filter(file =>
    /\.(png|jpe?g|gif|svg|webp|mp4|webm|mov)$/i.test(file)
  );

const getAllSourceFiles = dirs => {
  const allContent = [];
  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) return;
    fs.readdirSync(dir).forEach(file => {
      if (/\.(html|css|js)$/i.test(file)) {
        const content = fs.readFileSync(path.join(dir, file), "utf-8");
        allContent.push(content);
      }
    });
  });
  return allContent;
};

const promptYesNo = question => {
  return new Promise(resolve => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    rl.question(question + " (y/n): ", answer => {
      rl.close();
      resolve(answer.toLowerCase() === "y");
    });
  });
};

const main = async () => {
  const assets = getAllAssets(assetDir);
  const sourceFiles = getAllSourceFiles(sourceDirs);

  const unusedAssets = assets.filter(asset => !isAssetUsed(asset, sourceFiles));

  if (unusedAssets.length === 0) {
    console.log("✅ No unused images/videos found.");
    return;
  }

  console.log("❌ Unused assets:");
  unusedAssets.forEach(file => console.log("  -", file));

  const confirm = await promptYesNo("\n⚠️ Do you want to delete these files?");
  if (!confirm) {
    console.log("Aborted.");
    return;
  }

  // Delete files
  unusedAssets.forEach(file => {
    const fullPath = path.join(assetDir, file);
    fs.unlinkSync(fullPath);
    console.log("🗑️ Deleted:", file);
  });

  console.log("\n✅ Done! All unused assets deleted.");
};

main();
