import app from "./app/app.js";

const port = 3000;
app.listen(port, () => {
  console.log("server listing on port", port);
});
