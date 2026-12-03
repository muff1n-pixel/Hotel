import { GetHotelReceptionLayoutsData, HotelReceptionLayoutsData } from "@pixel63/events";
import { UserProtobuffListener } from "../../../Interfaces/UserProtobuffListener";
import User from "../../../../Users/User";
import { HotelReceptionLayoutModel } from "../../../../../Database/Models/Hotel/HotelReceptionLayoutModel";
import { Op } from "sequelize";

function getLayoutData(layout: HotelReceptionLayoutModel) {
    return {
        id: layout.id,
        name: layout.name,
        active: layout.active,

        leftImage: layout.leftImage,
        rightImage: layout.rightImage,
        gradientImage: layout.gradientImage,
        logoImage: layout.logoImage,
    };
}

export default class GetHotelReceptionLayoutsEvent implements UserProtobuffListener<GetHotelReceptionLayoutsData> {
    async handle(user: User, payload: GetHotelReceptionLayoutsData) {
        const permissions = await user.getPermissions();

        if(!permissions.hasPermission("hotel:edit_reception")) {
            throw new Error("User is not privileged to read hotel receptions.");
        }
        
        const [layoutResults, activeLayout] = await Promise.all([
            HotelReceptionLayoutModel.findAndCountAll({
                where: {
                    ...(payload.searchName && payload.searchName.length && {
                        name: {
                            [Op.like]: `%${payload.searchName}%`
                        }
                    }),
                },
                order: ["active", "name"],
                limit: 20,
                offset: payload.offset
            }),
            HotelReceptionLayoutModel.findOne({
                where: {
                    active: true
                }
            })
        ]);

        user.sendProtobuff(HotelReceptionLayoutsData, HotelReceptionLayoutsData.create({
            layouts: layoutResults.rows.map(getLayoutData),
            count: layoutResults.count,
            activeLayout: activeLayout ? getLayoutData(activeLayout) : undefined
        }));
    }
}
