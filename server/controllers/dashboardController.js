const { getApplicationStats } = require("../models/dashboardModel");

const getDashboardStats = async (req, res) => {
    try {
        const userId = req.user.id;

        const stats = await getApplicationStats(userId);

        res.status(200).json({
            stats
        });
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Server error"
        });
    }
};

module.exports = {
    getDashboardStats
};