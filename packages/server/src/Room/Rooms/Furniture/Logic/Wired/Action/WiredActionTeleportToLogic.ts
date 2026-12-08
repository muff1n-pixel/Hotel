import { RoomPositionOffsetData } from "@pixel63/events";
import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";

export type DelayedMessageData = {
    userId: string;
    timestamp: number;
};

export default class WiredActionTeleportToLogic extends WiredActionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleAction(options?: WiredTriggerOptions): Promise<void> {
        if(options?.roomUser) {
            const furnitureSelection = this.getFurnitureSelection();

            const randomFurniture = furnitureSelection[Math.floor(Math.random() * furnitureSelection.length)];

            if(randomFurniture) {
                await this.setActive();
                
                options.roomUser.path.teleportTo(RoomPositionOffsetData.fromJSON(randomFurniture.model.position), undefined, false);
            }
        }
    }
}