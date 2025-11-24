import { pool } from "../services/mysql.js";

export const userRepo = {
    getUsers: async () => {
        const db = await pool;
        const ketqua = await db.query("SELECT * FROM Users");
        return ketqua;
    }
};

