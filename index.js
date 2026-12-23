// import express from "express";

// class AppError extends Error {
//     constructor(status, code, message, details = null) {
//         super(message);
//         this.status = status;
//         this.code = code;
//         this.details = details;

//     }
// }

// const app = express();
// app.use(express.json());

// app.get("/api/users/:id", async (req, res, next) => {
//     try {
//         if (isNaN(req.params.id)) {
//             throw new AppError(400, "INVALID_ID", "ID raqam bo'lishi kerak", {
//                 id: req.params.id,
//             });
//         }

//         throw new AppError(404, "NOT_FOUND", "Foydalanuvchi topilmadi", {
//             id: req.params.id,
            
//         });
//     } catch (err) {
//         next(err);
//     }
// });

// app.use((err, req, res, next) => {
//     const status = err.status || 500;
//     res.status(status).json({
//         status,
//         code: err.code || "INTERNAL_ERROR",
//         message: err.message || "Server xatosi",
//         details: err.details || null,
//     });
// });

// app.listen(3000, () => console.log("3000 ishlayapti"));













import "dotenv/config";
import express from "express";
import helmet from "helmet";
import cors from "cors";

const rawPort = Number(process.env.PORT);
if (!rawPort || !process.env.CLIENT_URL) {
    throw new Error("PORT yoki CLIENT_URL .env da noto'g'ri");
}

const config = Object.freeze({
    port: rawPort,
    clientUrl: process.env.CLIENT_URL,
});

const app = express();

app.set("trust proxy", false);
app.use(helmet());
app.use(cors({ origin: config.clientUrl }));
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({ status: "ok", port: config.port });
});

app.listen(config.port, () =>
    console.log(`Ishlayabdi: http://localhost:${config.port}`),
);