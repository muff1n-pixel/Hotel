import { randomUUID } from "node:crypto";
import { UpdateHotelReceptionLayoutData } from "@pixel63/events";
import { HotelReceptionLayoutModel } from "../../../../../Database/Models/Hotel/HotelReceptionLayoutModel.js";
import User from "../../../../Users/User.js";
import { UserProtobuffListener } from "../../../Interfaces/UserProtobuffListener.js";

export default class UpdateHotelReceptionLayoutEvent implements UserProtobuffListener<UpdateHotelReceptionLayoutData> {
    async handle(user: User, payload: UpdateHotelReceptionLayoutData) {
        const permissions = await user.getPermissions();

        if(!permissions.hasPermission("hotel:edit_reception")) {
            throw new Error("User is not privileged to edit hotel receptions.");
        }

        const layoutData = {
            name: payload.name,
            leftImage: payload.leftImage,
            rightImage: payload.rightImage,
            gradientImage: payload.gradientImage,
            logoImage: payload.logoImage
        };

        if(payload.id) {
            const layout = await HotelReceptionLayoutModel.findByPk(payload.id);

            if(!layout) {
                throw new Error("Hotel reception layout does not exist.");
            }

            await layout.update(layoutData);
        }
        else {
            await HotelReceptionLayoutModel.create({
                id: randomUUID(),
                ...layoutData
            });
        }
    }
}
