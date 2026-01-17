import * as dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { wishRoutes } from "./routes/wish.route";
import { momentRoutes } from "./routes/moment.route";

dotenv.config();
const app = express();
app.use(express.json());
const PORT: number = parseInt(process.env.PORT as string);

app.use(cors());

app.get("/", (_, res) => {
    res.status(200).json({
        message: "Api is healthy..",
    });
});

app.use("/api/v1/birthday-wish", wishRoutes);
app.use("/api/v1/moment", momentRoutes);

app.listen(PORT, () => {
    console.log(`Speak lord, your server is listening on port ${PORT}`);
});
