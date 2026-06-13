import { PrismaService } from '../../prisma/prisma.service';
import type { CompleteOnboardingPayload, UpdateProfilePayload } from './types/users.types';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getProfile(username: string): Promise<{
        id: number;
        username: string;
        email: string;
        phoneNumber: string | null;
        firstName: string | null;
        lastName: string | null;
        middleName: string | null;
        age: number | null;
        gender: string | null;
        interests: string[];
        bio: string | null;
        profilePictureUrl: string | null;
        websiteUrl: string | null;
        location: string | null;
        isVerified: boolean;
        createdAt: Date;
        updatedAt: Date;
    } | {
        error: string;
    }>;
    updateProfile(data: UpdateProfilePayload): Promise<{
        message: string;
        user: {
            id: number;
            username: string;
            email: string;
            phoneNumber: string | null;
            password: string;
            firstName: string | null;
            lastName: string | null;
            middleName: string | null;
            age: number | null;
            gender: string | null;
            interests: string[];
            bio: string | null;
            profilePictureUrl: string | null;
            websiteUrl: string | null;
            location: string | null;
            isVerified: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    completeOnboarding(data: CompleteOnboardingPayload): Promise<{
        error: string;
        message?: undefined;
    } | {
        message: string;
        error?: undefined;
    }>;
}
