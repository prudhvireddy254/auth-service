"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const argon2 = __importStar(require("argon2"));
const dotenv = __importStar(require("dotenv"));
const pg_1 = require("pg");
dotenv.config();
const pool = new pg_1.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new adapter_pg_1.PrismaPg(pool);
const prisma = new client_1.PrismaClient({ adapter });
const SEED_USERS = [
    { username: 'admin', email: 'admin@nomanstop.com', password: 'admin_password123' },
    { username: 'john_doe', email: 'john@nomanstop.com', password: 'secretpassword' },
    { username: 'noman', email: 'noman@nomanstop.com', password: 'password123' },
    { username: 'alex', email: 'alex@nomanstop.com', password: 'password123' },
    { username: 'sara', email: 'sara@nomanstop.com', password: 'password123' },
    { username: 'mike', email: 'mike@nomanstop.com', password: 'password123' },
    { username: 'jenny', email: 'jenny@nomanstop.com', password: 'password123' },
    { username: 'john', email: 'john.personal@nomanstop.com', password: 'password123' },
];
async function hashPassword(password) {
    return argon2.hash(password, { type: argon2.argon2id });
}
async function main() {
    console.log('Starting seed process...');
    const created = [];
    for (const seedUser of SEED_USERS) {
        const hashedPassword = await hashPassword(seedUser.password);
        await prisma.user.upsert({
            where: { username: seedUser.username },
            update: { password: hashedPassword },
            create: {
                username: seedUser.username,
                email: seedUser.email,
                password: hashedPassword,
                interests: [],
            },
        });
        created.push(seedUser.username);
    }
    console.log('Database seeded successfully!');
    console.log('Created/updated test users:', created.join(', '));
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
});
//# sourceMappingURL=seed.js.map