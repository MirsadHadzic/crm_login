const companyModel = require("../models/companyModel");
const { companySchema } = require("../validators/schemas");

async function list(req, res, next) {
  try {
    const companies = await companyModel.listCompanies();
    res.json(companies);
  } catch (error) {
    next(error);
  }
}

async function getById(req, res, next) {
  try {
    const company = await companyModel.getCompanyById(Number(req.params.id));
    if (!company) {
      return res.status(404).json({ error: "Company not found" });
    }
    return res.json(company);
  } catch (error) {
    return next(error);
  }
}

async function create(req, res, next) {
  try {
    const value = await companySchema.validateAsync(req.body);
    const company = await companyModel.createCompany(value);
    res.status(201).json(company);
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const value = await companySchema.validateAsync(req.body);
    const company = await companyModel.updateCompany(Number(req.params.id), value);
    if (!company) {
      return res.status(404).json({ error: "Company not found" });
    }
    return res.json(company);
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  try {
    const deleted = await companyModel.deleteCompany(Number(req.params.id));
    if (!deleted) {
      return res.status(404).json({ error: "Company not found" });
    }
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  list,
  getById,
  create,
  update,
  remove,
};
