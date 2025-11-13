import dotenv from 'dotenv';
import express from 'express';
import connectDB from './db/database.js';
import { default as authRoutes, default as router } from './routes/auth.route.js';
import cartRouter from './routes/cart.route.js';

dotenv.config();
connectDB();
const app = express();
const PORT = process.env.PORT || 3000;


app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.use(express.json());
app.use('/auth', authRoutes);
app.use("/api", router)
app.use("/cart", cartRouter)
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});