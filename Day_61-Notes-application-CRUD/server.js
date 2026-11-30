const app = require("./src/app");

const dotenv = require("dotenv"); // dotenv is a packege
dotenv.config();

const port = process.env.port();

app.listen(port, () => {
  console.log(`server is listing on port ${port}`);
});
