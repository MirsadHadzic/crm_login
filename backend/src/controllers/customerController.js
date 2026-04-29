const customerModel = require("../models/customerModel");
const interactionModel = require("../models/interactionModel");
const { customerSchema } = require("../validators/schemas");

async function list(req, res, next) {
  try {
    const customers = await customerModel.listCustomers();
    res.json(customers);
  } catch (error) {
    next(error);
  }
}

async function getById(req, res, next) {
  try {
    const customerId = Number(req.params.id);
    const customer = await customerModel.getCustomerById(customerId);
    if (!customer) {
      return res.status(404).json({ error: "Customer not found" });
    }
    const interactions = await interactionModel.listInteractionsByCustomer(customerId);
    return res.json({ ...customer, interactions });
  } catch (error) {
    return next(error);
  }
}

async function create(req, res, next) {
  try {
    const value = await customerSchema.validateAsync(req.body);
    const customer = await customerModel.createCustomer(value);
    res.status(201).json(customer);
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const value = await customerSchema.validateAsync(req.body);
    const customer = await customerModel.updateCustomer(Number(req.params.id), value);
    if (!customer) {
      return res.status(404).json({ error: "Customer not found" });
    }
    return res.json(customer);
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  try {
    const deleted = await customerModel.deleteCustomer(Number(req.params.id));
    if (!deleted) {
      return res.status(404).json({ error: "Customer not found" });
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
