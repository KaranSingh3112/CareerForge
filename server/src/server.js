import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

try {
    await connectDB();
    app.listen(PORT, (error) => {
        if (error) throw error;
        console.log(`Server running on http://localhost:${PORT}`);
    });

} catch (error) {
    console.error("Server failed to start: ", error.message);
    process.exit(1);
}

