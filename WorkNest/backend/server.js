// import app from "./app.js";
// import 'dotenv/config'
// import connectDB from "./src/config/db.js";
// const port = process.env.PORT

// connectDB()

// app.listen(port, console.log(`Server is running on ${port}`))

// app.listen(port, console.log(`Server is running on ${port}`))

import app from "./app.js";
import 'dotenv/config'
import connectDB from "./src/config/db.js";

const port = process.env.PORT || 5000;

connectDB();

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});