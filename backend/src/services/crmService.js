const companyModel = require("../models/companyModel");
const customerModel = require("../models/customerModel");
const interactionModel = require("../models/interactionModel");

async function dashboardMetrics() {
  const [customers, companies, recentInteractions] = await Promise.all([
    customerModel.listCustomers(),
    companyModel.listCompanies(),
    interactionModel.recentInteractions(5),
  ]);

  return {
    totalCustomers: customers.length,
    totalCompanies: companies.length,
    recentInteractions,
  };
}

module.exports = {
  dashboardMetrics,
};
