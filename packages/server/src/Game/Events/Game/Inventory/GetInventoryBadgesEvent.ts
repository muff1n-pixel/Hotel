import { GetUserInventoryBadgesData } from "@pixel63/events";
import User from "../../../Users/User.js";
import { UserProtobuffListener } from "../../Interfaces/UserProtobuffListener.js";

export default class GetInventoryBadgesEvent implements UserProtobuffListener<GetUserInventoryBadgesData> {
    minimumDurationBetweenEvents?: number = 100;

    async handle(user: User): Promise<void> {
        await user.getInventory().sendBadges();
    }
}
