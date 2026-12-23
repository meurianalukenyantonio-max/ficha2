const express = require("express");
const mainRouter = require("./routes/main.route");

const app = express();

app.set("port", process.env.PORT || process.env.port || 5000);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use((req, res, next) => {
  console.log(`URL: ${req.originalUrl}`);
  console.log(`Data e hora: ${new Date().toString()}`);
  next();
});

app.use("/", mainRouter);

app.listen(app.get("port"), () => {
  console.log("Servidor iniciado na porta: " + app.get("port"));
});