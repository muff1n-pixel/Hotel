import { SetHotelReceptionLayoutActiveData, GetHotelReceptionLayoutsData } from "@pixel63/events";
import { HotelReceptionLayoutModel } from "../../../../../Database/Models/Hotel/HotelReceptionLayoutModel.js";
import User from "../../../../Users/User.js";
import { UserProtobuffListener } from "../../../Interfaces/UserProtobuffListener.js";
import GetHotelReceptionLayoutsEvent from "./GetHotelReceptionLayoutsEvent.js";

export default class SetHotelReceptionLayoutActiveEvent implements UserProtobuffListener<SetHotelReceptionLayoutActiveData> {
    async handle(user: User, payload: SetHotelReceptionLayoutActiveData) {
        const permissions = await user.getPermissions();

        if(!permissions.hasPermission("hotel:edit_reception")) {
            throw new Error("User is not privileged to update hotel receptions.");
        }

        const layout = await HotelReceptionLayoutModel.findByPk(payload.id);

        if(!layout) {
            throw new Error("Hotel reception layout does not exist.");
        }

        await HotelReceptionLayoutModel.update({ active: false }, {
            where: {
                active: true
            }
        });

        await layout.update({ active: true });

        await new GetHotelReceptionLayoutsEvent().handle(user, GetHotelReceptionLayoutsData.create({
            offset: payload.offset,
            searchName: payload.searchName
        }));
    }
}
