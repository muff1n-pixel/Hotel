import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";
import { RoomActorChatData } from "@pixel63/events";

export default class WiredActionBotTalkToUserLogic extends WiredActionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleAction(options?: WiredTriggerOptions): Promise<void> {
        if(!this.roomFurniture.model.data?.common?.bot) {
            return;
        }

        if(!options?.roomUser) {
            return;
        }

        const bot = this.getBot();
        const userMessageData = this.getUserMessageData();

        await this.setActive();

        options.roomUser.user.sendProtobuff(RoomActorChatData, RoomActorChatData.create({
            actor: {
                bot: {
                    botId: bot.model.id
                }
            },

            message: userMessageData.message,
            roomChatStyleId: "bot_guide",
            options: {
                italic: userMessageData.whisper
            }
        }));
    }
}
