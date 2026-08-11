const pool = require("../config/db");

const createApplication = async (
    userId,
    companyName,
    jobTitle,
    location,
    jobType,
    status,
    applicationDate,
    jobLink,
    notes
) => {
    const result = await pool.query(
        `INSERT INTO applications
        (user_id, company_name, job_title, location, job_type, status, application_date, job_link, notes)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *`,
        [
            userId,
            companyName,
            jobTitle,
            location,
            jobType,
            status,
            applicationDate,
            jobLink,
            notes
        ]
    );

    return result.rows[0];
};

const getApplicationsByUser = async (userId) => {
    const result = await pool.query(
        "SELECT * FROM applications WHERE user_id = $1 ORDER BY created_at DESC",
        [userId]
    );

    return result.rows;
};

const getApplicationById = async (applicationId, userId) => {
    const result = await pool.query(
        "SELECT * FROM applications WHERE id = $1 AND user_id = $2",
        [applicationId, userId]
    );

    return result.rows[0];
};

const updateApplication = async (
    applicationId,
    userId,
    companyName,
    jobTitle,
    location,
    jobType,
    status,
    applicationDate,
    jobLink,
    notes
) => {
    const result = await pool.query(
        `UPDATE applications
        SET company_name = $1,
            job_title = $2,
            location = $3,
            job_type = $4,
            status = $5,
            application_date = $6,
            job_link = $7,
            notes = $8,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $9 AND user_id = $10
        RETURNING *`,
        [
            companyName,
            jobTitle,
            location,
            jobType,
            status,
            applicationDate,
            jobLink,
            notes,
            applicationId,
            userId
        ]
    );

    return result.rows[0];
};

const deleteApplication = async (applicationId, userId) => {
    const result = await pool.query(
        "DELETE FROM applications WHERE id = $1 AND user_id = $2 RETURNING *",
        [applicationId, userId]
    );

    return result.rows[0];
};

module.exports = {
    createApplication,
    getApplicationsByUser,
    getApplicationById,
    updateApplication,
    deleteApplication
};