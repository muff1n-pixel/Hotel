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

        const bot = this.getBot();
        const furnitureSelection = this.getFurnitureSelection();

        await this.setActive();

        const targetFurniture = furnitureSelection[Math.floor(Math.random() * furnitureSelection.length)];

        if(!targetFurniture) {
            return;
        }

        bot.path.teleportTo(RoomPositionOffsetData.fromJSON(targetFurniture.model.position), true);
    }
}
