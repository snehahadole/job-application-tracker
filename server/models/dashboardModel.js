const pool = require("../config/db");

const getApplicationStats = async (userId) => {
    const result = await pool.query(
        "SELECT " +
        "COUNT(*) AS total, " +
        "COUNT(*) FILTER (WHERE status = 'Applied') AS applied, " +
        "COUNT(*) FILTER (WHERE status = 'Interview') AS interview, " +
        "COUNT(*) FILTER (WHERE status = 'Rejected') AS rejected, " +
        "COUNT(*) FILTER (WHERE status = 'Selected') AS selected " +
        "FROM applications " +
        "WHERE user_id = $1",
        [userId]
    );

    return result.rows[0];
};

module.exports = {
    getApplicationStats
};