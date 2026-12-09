import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";
import { RoomBotsData } from "@pixel63/events";

export default class WiredActionBotChangeClothesLogic extends WiredActionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleAction(options?: WiredTriggerOptions): Promise<void> {
        if(!options?.roomUser) {
            return;
        }

        await this.setActive();

        const bot = this.getBot();
        const figureConfigurationData = this.getFigureConfigurationData();

        await bot.model.update({
            figureConfiguration: figureConfigurationData
        });

        bot.room.sendProtobuff(RoomBotsData, RoomBotsData.fromJSON({
            botsUpdated: [
                {
                    ...bot.model.toJSON(),
                    position: bot.position,
                    direction: bot.direction
                }
            ]
        }));
    }
}
