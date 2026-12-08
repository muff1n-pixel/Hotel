import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";
import { RoomPositionOffsetData } from "@pixel63/events";

export default class WiredActionBotTeleportToFurniLogic extends WiredActionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleAction(options?: WiredTriggerOptions): Promise<void> {
        if(!this.roomFurniture.model.data?.common?.bot) {
            return;
        }

        const furnitureSelection = this.getFurnitureSelection();

        await this.setActive();

        const bot = this.roomFurniture.room.bots.find((bot) => bot.model.name.toLowerCase() === this.roomFurniture.model.data?.common?.bot?.botName?.toLowerCase());

        if(!bot) {
            return;
        }

        const targetFurniture = furnitureSelection[Math.floor(Math.random() * furnitureSelection.length)];

        if(!targetFurniture) {
            return;
        }

        bot.path.teleportTo(RoomPositionOffsetData.fromJSON(targetFurniture.model.position), true);
    }
}
