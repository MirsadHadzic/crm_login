const interactionModel = require("../models/interactionModel");
const { interactionSchema } = require("../validators/schemas");

async function list(req, res, next) {
  try {
    const interactions = await interactionModel.listInteractions();
    res.json(interactions);
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const value = await interactionSchema.validateAsync(req.body);
    const interaction = await interactionModel.createInteraction(value);
    res.status(201).json(interaction);
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const value = await interactionSchema.validateAsync(req.body);
    const interaction = await interactionModel.updateInteraction(
      Number(req.params.id),
      value
    );
    if (!interaction) {
      return res.status(404).json({ error: "Interaction not found" });
    }
    return res.json(interaction);
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  try {
    const deleted = await interactionModel.deleteInteraction(Number(req.params.id));
    if (!deleted) {
      return res.status(404).json({ error: "Interaction not found" });
    }
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  list,
  create,
  update,
  remove,
};
