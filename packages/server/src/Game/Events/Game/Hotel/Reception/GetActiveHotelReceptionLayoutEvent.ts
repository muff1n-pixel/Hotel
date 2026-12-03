import { ActiveHotelReceptionLayoutData, GetActiveHotelReceptionLayoutData } from "@pixel63/events";
import { HotelReceptionLayoutModel } from "../../../../../Database/Models/Hotel/HotelReceptionLayoutModel.js";
import User from "../../../../Users/User.js";
import { UserProtobuffListener } from "../../../Interfaces/UserProtobuffListener.js";

export default class GetActiveHotelReceptionLayoutEvent implements UserProtobuffListener<GetActiveHotelReceptionLayoutData> {
    async handle(user: User) {
        const layout = await HotelReceptionLayoutModel.findOne({
            where: {
                active: true
            }
        });

        user.sendProtobuff(ActiveHotelReceptionLayoutData, ActiveHotelReceptionLayoutData.create({
            layout: layout ? {
                id: layout.id,
                name: layout.name,
                active: layout.active,
                leftImage: layout.leftImage,
                rightImage: layout.rightImage,
                gradientImage: layout.gradientImage,
                logoImage: layout.logoImage
            } : undefined
        }));
    }
}
