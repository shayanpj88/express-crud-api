import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import postsRoute from "./routes/posts.js";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/error.js";
import notFound from "./middleware/notFound.js";
const port = process.env.PORT || 8000;

// Get the directory name
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Body Parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// use logger middleware for all routes
app.use(logger);

// set up static public folder
app.use(express.static(path.join(__dirname, "public")));

// Use Route module for posts
app.use("/api/posts", postsRoute);

// Handle not found routes
app.use(notFound);

// Custom error-handling middleware
// Must be placed *after* all routes and other middleware
// to catch errors passed via next(err)
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
