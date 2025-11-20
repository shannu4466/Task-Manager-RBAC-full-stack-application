export type UserRole = "user" | "admin";

export interface User {
    id: number;
    username: string;
    role: UserRole;
}

export interface Task {
    id: number;
    title: string;
    description?: string;
    status: string;
    createdBy: number;
    createdAt: string;
}
