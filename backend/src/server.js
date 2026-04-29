const env = require("./config/env");
const logger = require("./utils/logger");
const app = require("./app");

app.listen(env.port, () => {
  logger.info(`CRM backend listening on port ${env.port}`);
});
