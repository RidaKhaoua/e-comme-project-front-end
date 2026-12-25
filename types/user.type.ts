

type TRole = "USER" | "ADMIN";

export interface IUser {
    id:string;
    firstName?: string;
    lastName?: string;
    email:string;
    role?: TRole;
    createdAt: string;
    updatedAt: string;
}



