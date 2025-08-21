const greet = require('./app.js');
if (greet() === "Christ Bumstead!") {
    console.log("✔ Test passed!");
    Process.exit(0);
} else {
    console.log("❌ Test failed!");
    Process.exit(1);
}