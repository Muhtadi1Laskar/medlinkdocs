import { ApiError } from "../../utils/error.js";
import { customExistCheck } from "../auth/auth.repository.js";
import { findUser } from "./user.repository.js";


export const userProfileService = async ({ userId }) => {
    const existingUser = customExistCheck({
        queryField: "user_id",
        tableName: "users",
        data: userId
    });

    if (!existingUser) {
        throw new ApiError(
            404,
            "INVALID_CREDENTTIALS",
            "Invalid Users"
        );
    }

    const user = await findUser({
        queryField: "user_id",
        queryValue: userId
    });

    if (!user) {
        throw new ApiError(
            500,
            "FAILED_TO_FETCH",
            "Failed to retrive the user information"
        );
    }

    return {
        message: "Successfully fetched the user profile data",
        user
    };
}