import { GetHotelReceptionPromotionImagesData, HotelReceptionPromotionImagesData } from "@pixel63/events";
import { readdirSync } from "node:fs";
import path from "node:path";
import { config } from "../../../../Config/Config.js";
import User from "../../../../Users/User.js";
import { UserProtobuffListener } from "../../../Interfaces/UserProtobuffListener.js";

export default class GetHotelReceptionPromotionImagesEvent implements UserProtobuffListener<GetHotelReceptionPromotionImagesData> {
    async handle(user: User) {
        const permissions = await user.getPermissions();

        if(!permissions.hasPermission("hotel:edit_reception")) {
            throw new Error("User is not privileged to read hotel reception promotion images.");
        }

        const directory = path.join(config.assets.path, "reception", "promos");
        const images = readdirSync(directory, { withFileTypes: true })
            .filter((entry) => entry.isFile())
            .map((entry) => entry.name)
            .sort((a, b) => a.localeCompare(b));

        user.sendProtobuff(HotelReceptionPromotionImagesData, HotelReceptionPromotionImagesData.create({
            images
        }));
    }
}
