import { IUser } from "../../../types/types";

export interface IAuthState {
    user: IUser;
    isAuth: boolean;
    errorMessage: string;
    users: IUser[];
}

export interface IAuthRejectResponse {
    statusCode: number;
    message: string;
}
