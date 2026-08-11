const {
    createApplication,
    getApplicationsByUser,
    getApplicationById,
    updateApplication,
    deleteApplication
} = require("../models/applicationModel");

const addApplication = async (req, res) => {
    try {
        const userId = req.user.id;

        const {
            companyName,
            jobTitle,
            location,
            jobType,
            status,
            applicationDate,
            jobLink,
            notes
        } = req.body;

        if (!companyName || !jobTitle) {
            return res.status(400).json({
                message: "Company name and job title are required"
            });
        }

        const application = await createApplication(
            userId,
            companyName,
            jobTitle,
            location,
            jobType,
            status,
            applicationDate,
            jobLink,
            notes
        );

        res.status(201).json({
            message: "Application added successfully",
            application
        });
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Server error"
        });
    }
};

const getApplications = async (req, res) => {
    try {
        const userId = req.user.id;

        const applications = await getApplicationsByUser(userId);

        res.status(200).json({
            applications
        });
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Server error"
        });
    }
};

const getApplication = async (req, res) => {
    try {
        const userId = req.user.id;
        const applicationId = req.params.id;

        const application = await getApplicationById(
            applicationId,
            userId
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            application
        });
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Server error"
        });
    }
};

const editApplication = async (req, res) => {
    try {
        const userId = req.user.id;
        const applicationId = req.params.id;

        const {
            companyName,
            jobTitle,
            location,
            jobType,
            status,
            applicationDate,
            jobLink,
            notes
        } = req.body;

        if (!companyName || !jobTitle) {
            return res.status(400).json({
                message: "Company name and job title are required"
            });
        }

        const application = await updateApplication(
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
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application updated successfully",
            application
        });
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Server error"
        });
    }
};

const removeApplication = async (req, res) => {
    try {
        const userId = req.user.id;
        const applicationId = req.params.id;

        const application = await deleteApplication(
            applicationId,
            userId
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application deleted successfully"
        });
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Server error"
        });
    }
};

module.exports = {
    addApplication,
    getApplications,
    getApplication,
    editApplication,
    removeApplication
};