import { GetHotelReceptionData, HotelReceptionData } from "@pixel63/events";
import { HotelReceptionLayoutModel } from "../../../../../Database/Models/Hotel/HotelReceptionLayoutModel.js";
import { HotelReceptionPromotionModel } from "../../../../../Database/Models/Hotel/HotelReceptionPromotionModel.js";
import User from "../../../../Users/User.js";
import { UserProtobuffListener } from "../../../Interfaces/UserProtobuffListener.js";

export default class GetHotelReceptionEvent implements UserProtobuffListener<GetHotelReceptionData> {
    async handle(user: User) {
        const [layout, promotions] = await Promise.all([
            HotelReceptionLayoutModel.findOne({
                where: {
                    active: true
                }
            }),
            HotelReceptionPromotionModel.findAll({
                where: {
                    active: true
                },
                order: [["sort", "ASC"], ["createdAt", "ASC"]]
            })
        ]);

        user.sendProtobuff(HotelReceptionData, HotelReceptionData.create({
            layout: layout ? {
                id: layout.id,
                name: layout.name,
                active: layout.active,
                leftImage: layout.leftImage,
                rightImage: layout.rightImage,
                gradientImage: layout.gradientImage,
                logoImage: layout.logoImage
            } : undefined,
            promotions: promotions.map((promotion) => ({
                id: promotion.id,
                title: promotion.title,
                description: promotion.description,
                image: promotion.image,
                buttonText: promotion.buttonText,
                url: promotion.url,
                active: promotion.active,
                sort: promotion.sort
            }))
        }));
    }
}
