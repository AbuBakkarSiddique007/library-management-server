import express, { Application, Request, Response } from "express";
import { indexRoutes } from "./app/routes";
import notFound from "./app/middlewares/notFound";
const app: Application = express();

// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON bodies
app.use(express.json());

// Basic route
app.get('/', async (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: 'API is working',
    })
});

app.use("/api/v1", indexRoutes);

app.use(notFound)

export default app