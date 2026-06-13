import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../prisma/prisma.service';
import type { LoginPayload, RegisterPayload, ResetPasswordPayload } from './types/auth.types';
export declare class AuthService {
    private readonly jwtService;
    private readonly prisma;
    constructor(jwtService: JwtService, prisma: PrismaService);
    register(data: RegisterPayload): Promise<{
        error: string;
        message?: undefined;
        user?: undefined;
    } | {
        message: string;
        user: {
            id: number;
            username: string;
            email: string;
        };
        error?: undefined;
    }>;
    login(data: LoginPayload): Promise<{
        message: string;
        access_token: string;
        error?: undefined;
    } | {
        error: string;
        message?: undefined;
        access_token?: undefined;
    }>;
    resetPassword(data: ResetPasswordPayload): Promise<{
        error: string;
        message?: undefined;
    } | {
        message: string;
        error?: undefined;
    }>;
}
