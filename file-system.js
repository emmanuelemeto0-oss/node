const fs = require("node:fs/promises");

async function runFileExercise() {
  await fs.writeFile("welcome.txt", "Hello Node\n", "utf8");
  console.log('Created "welcome.txt" with the line: Hello Node');

  try {
    const contents = await fs.readFile("hello.txt", "utf8");
    console.log("Contents of hello.txt:");
    console.log(contents);
  } catch (error) {
    if (error.code === "ENOENT") {
      console.log('hello.txt was not found. Create it in this folder to try the read step.');
      return;
    }
    throw error;
  }
}

runFileExercise().catch((error) => {
  console.error("File exercise failed:", error.message);
  process.exitCode = 1;
});
