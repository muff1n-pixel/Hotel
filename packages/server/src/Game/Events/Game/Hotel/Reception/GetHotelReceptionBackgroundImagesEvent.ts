import { GetHotelReceptionBackgroundImagesData, HotelReceptionBackgroundImagesData } from "@pixel63/events";
import { UserProtobuffListener } from "../../../Interfaces/UserProtobuffListener";
import User from "../../../../Users/User";
import { readdirSync } from "node:fs";
import { config } from "../../../../Config/Config";
import path from "node:path";

export default class GetHotelReceptionBackgroundImagesEvent implements UserProtobuffListener<GetHotelReceptionBackgroundImagesData> {
    async handle(user: User) {
        const permissions = await user.getPermissions();

        if(!permissions.hasPermission("hotel:edit_reception")) {
            throw new Error("User is not privileged to read hotel receptions.");
        }

        const getImages = (folder: string) => {
            const directory = path.join(config.assets.paths.reception.backgrounds, folder);

            return readdirSync(directory, {
                recursive: true,
                encoding: "utf-8",
                withFileTypes: true
            })
                .filter((image) => image.isFile())
                .map((image) => image.name)
                .sort((a, b) => a.localeCompare(b));
        };

        user.sendProtobuff(HotelReceptionBackgroundImagesData, HotelReceptionBackgroundImagesData.create({
            left: getImages("left"),
            right: getImages("right"),
            logo: getImages("logo"),
            gradient: getImages("gradient")
        }));
    }
}
