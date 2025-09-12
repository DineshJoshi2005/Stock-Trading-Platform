const { model } = require('mongoose');

const { holdingSchema } = require('../Schema/HoldingSchema');

const holdingModel = new model("holding", holdingSchema);

module.exports = { holdingModel };