import pool from "../../config/database.js";

export const findUser = async ({
    queryField,
    queryValue
}) => {
    const queryStr = `
        SELECT 
            email, 
            first_name, 
            last_name, 
            created_at, 
            updated_at
        FROM users
        WHERE ${queryField} = $1;
    `;

    const result = await pool.query(queryStr, [queryValue]);

    return result.rows[0] ?? null;
}
