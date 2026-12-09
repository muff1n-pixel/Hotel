import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";

export default class WiredActionBotFollowUserLogic extends WiredActionLogic {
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

        await this.setActive();

        const bot = this.getBot();
        const botData = this.getBotData();

        if(botData.stopFollowing) {
            bot.stopFollowingUser(options.roomUser);
        }
        else {
            bot.setFollowingUser(options.roomUser);
        }
    }
}
