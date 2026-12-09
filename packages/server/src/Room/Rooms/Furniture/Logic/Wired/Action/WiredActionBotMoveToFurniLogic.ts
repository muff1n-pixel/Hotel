import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";
import { RoomPositionOffsetData } from "@pixel63/events";

export default class WiredActionBotMoveToFurniLogic extends WiredActionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleAction(options?: WiredTriggerOptions): Promise<void> {
        if(!this.roomFurniture.model.data?.common?.bot) {
            return;
        }

        await this.setActive();

        const bot = this.getBot();
        const furnitureSelection = this.getFurnitureSelection();

        const targetFurniture = furnitureSelection[Math.floor(Math.random() * furnitureSelection.length)];

        if(!targetFurniture) {
            return;
        }

        bot.path.walkTo(RoomPositionOffsetData.fromJSON(targetFurniture.model.position));
    }
}
