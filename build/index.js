"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.add = add;
const logger_1 = require("./logger");
const firstName = "atwieee";
logger_1.logger.info("Hello, TypeScript!");
logger_1.logger.info(`Hello, ${firstName}!`);
function add(a, b) {
    return a + b;
}
//# sourceMappingURL=index.js.map