package types

interface CommandLineArgs {
    [key: string]: string | number | boolean;
}

interface WindowProperties {
    width: number;
    height: number;
    title: string;
    isMaximized: boolean;
}

interface User {
    id: string;
    name: string;
    email: string;
}

interface ApiResponse<T> {
    data: T;
    error?: string;
    status: number;
}