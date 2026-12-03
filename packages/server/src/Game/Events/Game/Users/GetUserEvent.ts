import User from "../../../Users/User.js";
import { GetUserData } from "@pixel63/events";
import { UserProtobuffListener } from "../../Interfaces/UserProtobuffListener.js";

export default class GetUserEvent implements UserProtobuffListener<GetUserData> {
    minimumDurationBetweenEvents?: number = 10;

    async handle(user: User) {
        user.sendUserData();
    }
}
