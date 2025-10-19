
const app = require("./src/app");
const { connectDatabase } = require("./src/config/database");
const logger = require("./src/utils/logger");
const { config } = require('./src/config/env');
const employeeService = require('./src/services/employee.service');

const PORT = process.env.PORT || 3000;
let server;

(async () => {
    try {
        await connectDatabase();
        server = app.listen(PORT, () => {
            logger.info(
                `Server running in ${process.env.NODE_ENV} mode on port ${PORT}`
            );
        });
        if (config.seedOnStart) {
            await employeeService.seedEmployees();
            console.log('[Seed] Sample employees loaded');
        }

    } catch (err) {
        logger.error("Failed to connect to the database:", err);
        process.exit(1);
    }
})();


process.on("uncaughtException", (err) => {
    logger.error("Uncaught Exception:", err);
    process.exit(1);
});
