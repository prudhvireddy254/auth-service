"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JWT_EXPIRES_IN = exports.JWT_SECRET = void 0;
require("dotenv/config");
if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET environment variable is not set. Add it to your .env file.');
}
exports.JWT_SECRET = process.env.JWT_SECRET;
exports.JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '60m';
//# sourceMappingURL=jwt.constants.js.map