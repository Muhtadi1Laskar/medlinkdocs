import { successResponse } from "../../utils/response.js";
import { userProfileService } from "./user.service.js";

export const GetUserProfileController = async (req, res, next) => {
    try {
        const response = await userProfileService({
            userId: req.userId
        });
        successResponse(res, response, 200);
    } catch (error) {
        next(error);
    }
}