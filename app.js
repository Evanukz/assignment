const express = require("express");
const app = express();
const registerRouter = require("./route/register");
const loginRouter = require("./route/login");
const profileRouter = require("./route/profile");
const logoutRouter = require("./route/logout");
const changePasswordRouter = require("./route/change-password");
const adminRouter = require("./route/admin");
const dashboardRouter = require("./route/dashboard");
const PORT = 2000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("welcome");
});

app.use("/register", registerRouter);
app.use("/login", loginRouter);
app.use("/dashboard", dashboardRouter);
app.use("/profile", profileRouter);
app.use("/change-password", changePasswordRouter);
app.use("/logout", logoutRouter);
app.use("/admin", adminRouter);

app.listen(PORT, () => {
  console.log("server is now running on http://localhost:2000");
});