import { GetHotelReceptionPromotionsData, HotelReceptionPromotionData, HotelReceptionPromotionsData } from "@pixel63/events";
import { Op } from "sequelize";
import { HotelReceptionPromotionModel } from "../../../../../Database/Models/Hotel/HotelReceptionPromotionModel.js";
import User from "../../../../Users/User.js";
import { UserProtobuffListener } from "../../../Interfaces/UserProtobuffListener.js";

export default class GetHotelReceptionPromotionsEvent implements UserProtobuffListener<GetHotelReceptionPromotionsData> {
    async handle(user: User, payload: GetHotelReceptionPromotionsData) {
        const permissions = await user.getPermissions();

        if(!permissions.hasPermission("hotel:edit_reception")) {
            throw new Error("User is not privileged to read hotel reception promotions.");
        }

        const { rows: promotions, count} = await HotelReceptionPromotionModel.findAndCountAll({
            where: {
                ...(payload.searchTitle && payload.searchTitle.length && {
                    title: {
                        [Op.like]: `%${payload.searchTitle}%`
                    }
                }),
            },
            order: [["createdAt", "ASC"]],
            limit: 20,
            offset: payload.offset
        });

        user.sendProtobuff(HotelReceptionPromotionsData, HotelReceptionPromotionsData.create({
            promotions: promotions.map((promotion) => {
                return HotelReceptionPromotionData.create({
                    id: promotion.id,
                    title: promotion.title,
                    description: promotion.description,
                    image: promotion.image,
                    buttonText: promotion.buttonText,
                    url: promotion.url,
                    active: promotion.active,
                    sort: promotion.sort
                });
            }),
            count: count
        }));
    }
}
