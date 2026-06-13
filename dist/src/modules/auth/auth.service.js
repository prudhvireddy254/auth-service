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
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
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
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const argon2 = __importStar(require("argon2"));
const prisma_service_1 = require("../../prisma/prisma.service");
let AuthService = class AuthService {
    jwtService;
    prisma;
    constructor(jwtService, prisma) {
        this.jwtService = jwtService;
        this.prisma = prisma;
    }
    async register(data) {
        const username = typeof data?.username === 'string' ? data.username.trim() : '';
        const password = typeof data?.password === 'string' ? data.password : '';
        const email = typeof data?.email === 'string' ? data.email.trim().toLowerCase() : '';
        if (!username || !password || !email) {
            return { error: 'Username, password, and email are required.' };
        }
        const existingByUsername = await this.prisma.user.findUnique({
            where: { username },
        });
        if (existingByUsername) {
            return { error: 'User already exists!' };
        }
        const existingByEmail = await this.prisma.user.findUnique({
            where: { email },
        });
        if (existingByEmail) {
            return { error: 'Email is already registered.' };
        }
        const hashedPassword = await argon2.hash(password, {
            type: argon2.argon2id,
        });
        const newUser = await this.prisma.user.create({
            data: {
                username,
                password: hashedPassword,
                email,
                interests: [],
            },
        });
        return {
            message: 'User created successfully!',
            user: {
                id: newUser.id,
                username: newUser.username,
                email: newUser.email,
            },
        };
    }
    async login(data) {
        const username = typeof data?.username === 'string' ? data.username : '';
        const password = typeof data?.password === 'string' ? data.password : '';
        const user = await this.prisma.user.findUnique({ where: { username } });
        const isValid = user !== null && (await argon2.verify(user.password, password));
        if (isValid) {
            const payload = { username: user.username, sub: user.id };
            return {
                message: 'Login successful!',
                access_token: this.jwtService.sign(payload),
            };
        }
        return { error: 'Invalid username or password' };
    }
    async resetPassword(data) {
        const username = typeof data?.username === 'string' ? data.username : '';
        const newPassword = typeof data?.newPassword === 'string' ? data.newPassword : '';
        const user = await this.prisma.user.findUnique({ where: { username } });
        if (!user) {
            return { error: 'User does not exist!' };
        }
        const hashedPassword = await argon2.hash(newPassword, {
            type: argon2.argon2id,
        });
        await this.prisma.user.update({
            where: { username },
            data: { password: hashedPassword },
        });
        return { message: 'Password has been successfully changed!' };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        prisma_service_1.PrismaService])
], AuthService);
//# sourceMappingURL=auth.service.js.map