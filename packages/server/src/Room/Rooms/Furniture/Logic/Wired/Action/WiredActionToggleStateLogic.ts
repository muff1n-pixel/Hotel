import { RoomPositionOffsetData } from "@pixel63/events";
import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";

export type DelayedMessageData = {
    userId: string;
    timestamp: number;
};

export default class WiredActionToggleStateLogic extends WiredActionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleAction(options?: WiredTriggerOptions): Promise<void> {
        if(!this.roomFurniture.model.data?.common?.toggle) {
            return;
        }

        const furnitureSelection = this.getFurnitureSelection();

        for(const furniture of furnitureSelection) {
            const nextAnimation = (this.roomFurniture.model.data.common?.toggle.toggleType === "next")?(furniture.getNextAnimation()):(furniture.getPreviousAnimation());

            if(nextAnimation !== null) {
                furniture.setAnimation(nextAnimation);
            }
        }

        if(furnitureSelection.length > 0) {
            await this.setActive();
        }
    }
}
