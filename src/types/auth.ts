export interface User{
    id: number;
    name: string;
    email: string;
    role: 'customer' | 'admin';
}

export interface AuthResponse {
    accessToken: string;
    user: User;
}

export interface RegisterPayload {
    name: string;
    email: string;
    password: string;
}

export interface LoginPayload {
    email: string;
    password: string;
}