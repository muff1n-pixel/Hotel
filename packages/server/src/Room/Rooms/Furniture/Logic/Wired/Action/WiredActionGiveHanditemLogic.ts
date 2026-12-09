import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";
import { RoomActorChatData } from "@pixel63/events";

export default class WiredActionGiveHanditemLogic extends WiredActionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleAction(options?: WiredTriggerOptions): Promise<void> {
        if(!options?.roomUser) {
            return;
        }

        const handitemData = this.getHanditemData();

        await this.setActive();

        const botData = this.getBotData();

        if(botData.giveHanditemUsingBot) {
            const bot = this.getBot();

            bot.room.sendProtobuff(RoomActorChatData, RoomActorChatData.create({
                actor: {
                    bot: {
                        botId: bot.model.id
                    }
                },

                message: `*Gives ${options.roomUser.user.model.name} a hand item*`,
                roomChatStyleId: "bot_guide"
            }));
        }

        options.roomUser.pose.setEffect(`CarryItem.${handitemData.handitem}`);
    }
}
