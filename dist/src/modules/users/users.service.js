"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let UsersService = class UsersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getProfile(username) {
        const user = await this.prisma.user.findUnique({ where: { username } });
        if (!user)
            return { error: 'User not found' };
        const { password: _password, ...safeUser } = user;
        return safeUser;
    }
    async updateProfile(data) {
        const username = typeof data?.username === 'string' ? data.username : '';
        const firstName = typeof data?.firstName === 'string' ? data.firstName : undefined;
        const lastName = typeof data?.lastName === 'string' ? data.lastName : undefined;
        const age = typeof data?.age === 'number' ? data.age : undefined;
        const phoneNumber = typeof data?.phoneNumber === 'string' ? data.phoneNumber : undefined;
        const interests = Array.isArray(data?.interests)
            ? data.interests
            : undefined;
        const bio = typeof data?.bio === 'string' ? data.bio : undefined;
        const location = typeof data?.location === 'string' ? data.location : undefined;
        const gender = typeof data?.gender === 'string' ? data.gender : undefined;
        const updatedUser = await this.prisma.user.update({
            where: { username },
            data: {
                firstName,
                lastName,
                age,
                phoneNumber,
                interests,
                bio,
                location,
                gender,
            },
        });
        return { message: 'Profile updated successfully!', user: updatedUser };
    }
    async completeOnboarding(data) {
        const username = typeof data?.username === 'string' ? data.username.trim() : '';
        const interests = Array.isArray(data?.interests) ? data.interests : [];
        const following = Array.isArray(data?.following) ? data.following : [];
        if (!username) {
            return { error: 'Username is required.' };
        }
        if (interests.length === 0) {
            return { error: 'At least one interest is required.' };
        }
        const user = await this.prisma.user.findUnique({ where: { username } });
        if (!user) {
            return { error: 'User not found' };
        }
        await this.prisma.user.update({
            where: { username },
            data: { interests },
        });
        if (following.length > 0) {
            const targetUsers = await this.prisma.user.findMany({
                where: {
                    username: { in: following },
                    NOT: { id: user.id },
                },
                select: { id: true },
            });
            if (targetUsers.length > 0) {
                await this.prisma.follow.createMany({
                    data: targetUsers.map((target) => ({
                        followerId: user.id,
                        followingId: target.id,
                    })),
                    skipDuplicates: true,
                });
            }
        }
        return { message: 'Onboarding completed successfully!' };
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersService);
//# sourceMappingURL=users.service.js.map