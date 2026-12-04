import { randomUUID } from "node:crypto";
import { UpdateHotelReceptionPromotionData } from "@pixel63/events";
import { Op, Transaction } from "sequelize";
import { readdirSync } from "node:fs";
import path from "node:path";
import { HotelReceptionPromotionModel } from "../../../../../Database/Models/Hotel/HotelReceptionPromotionModel.js";
import { sequelize } from "../../../../../Database/Database.js";
import { config } from "../../../../Config/Config.js";
import User from "../../../../Users/User.js";
import { UserProtobuffListener } from "../../../Interfaces/UserProtobuffListener.js";
import GetHotelReceptionEvent from "./GetHotelReceptionEvent.js";
import GetHotelReceptionPromotionsEvent from "./GetHotelReceptionPromotionsEvent.js";

export default class UpdateHotelReceptionPromotionEvent implements UserProtobuffListener<UpdateHotelReceptionPromotionData> {
    async handle(user: User, payload: UpdateHotelReceptionPromotionData) {
        const permissions = await user.getPermissions();

        if(!permissions.hasPermission("hotel:edit_reception")) {
            throw new Error("User is not privileged to edit hotel reception promotions.");
        }

        const title = payload.title.trim();
        const description = payload.description.trim();
        const image = payload.image.trim();
        const buttonText = payload.buttonText.trim();
        const url = payload.url.trim();

        if(!title || !description || !buttonText || !url) {
            throw new Error("Hotel reception promotion fields cannot be empty.");
        }

        const isExternalUrl = /^https?:\/\/[^\\\s]+$/i.test(url);
        const isLocalPath = url.startsWith("/") && !url.startsWith("//") && !url.includes("\\");

        if(!isExternalUrl && !isLocalPath) {
            throw new Error("Hotel reception promotion URL must be an HTTP(S) URL or a local path.");
        }

        if(image) {
            const promotionImagesDirectory = path.join(config.assets.path, "reception", "promos");
            const availableImages = readdirSync(promotionImagesDirectory, { withFileTypes: true })
                .filter((entry) => entry.isFile())
                .map((entry) => entry.name);

            if(!availableImages.includes(image)) {
                throw new Error("Hotel reception promotion image does not exist.");
            }
        }

        await sequelize.transaction({
            isolationLevel: Transaction.ISOLATION_LEVELS.SERIALIZABLE
        }, async (transaction) => {
            if(payload.active) {
                const activeCount = await HotelReceptionPromotionModel.count({
                    where: {
                        active: true,
                        ...(payload.id && {
                            id: {
                                [Op.ne]: payload.id
                            }
                        })
                    },
                    transaction
                });

                if(activeCount >= 6) {
                    throw new Error("A maximum of 6 hotel reception promotions can be active.");
                }
            }

            const promotionData = {
                title,
                description,
                image,
                buttonText,
                url,
                active: payload.active,
                sort: payload.sort
            };

            if(payload.id) {
                const promotion = await HotelReceptionPromotionModel.findByPk(payload.id, { transaction });

                if(!promotion) {
                    throw new Error("Hotel reception promotion does not exist.");
                }

                await promotion.update(promotionData, { transaction });
            }
            else {
                await HotelReceptionPromotionModel.create({
                    id: randomUUID(),
                    ...promotionData
                }, { transaction });
            }
        });

        await new GetHotelReceptionPromotionsEvent().handle(user, {
            offset: payload.offset,
            searchTitle: payload.searchTitle
        });
        await new GetHotelReceptionEvent().handle(user);
    }
}
