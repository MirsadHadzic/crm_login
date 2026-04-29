const crmService = require("../services/crmService");

async function getDashboard(req, res, next) {
  try {
    const metrics = await crmService.dashboardMetrics();
    res.json(metrics);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getDashboard,
};
