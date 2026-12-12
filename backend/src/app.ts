

import express, {Request, Response} from "express";

import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
    res.json(
        {
            status: "ok",
            uptime: process.uptime(),
            timestamp: new Date().toISOString()
        }
    );
})
// Handle unknown routes
app.use(notFound);

// Handle all errors
app.use(errorHandler);

export default app;