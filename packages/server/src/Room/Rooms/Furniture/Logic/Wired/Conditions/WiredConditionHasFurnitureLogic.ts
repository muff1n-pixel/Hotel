import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredConditionLogic from "../WiredConditionLogic";
import { RoomPositionOffsetData } from "@pixel63/events";

export default class WiredConditionHasFurnitureLogic extends WiredConditionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleCondition(options?: WiredTriggerOptions): Promise<boolean> {
        const furnitureSelection = this.getFurnitureSelection();
        const furnitureInsideData = this.getFurnitureInsideData();

        if(!furnitureInsideData) {
            return true;
        }

        for(const roomFurniture of furnitureSelection) {
            if(!roomFurniture.room.furnitures.some((roomFurnitureInside) => roomFurnitureInside.model.id !== this.roomFurniture.model.id && roomFurnitureInside.isPositionInside(RoomPositionOffsetData.fromJSON(roomFurniture.model.position)))) {
                if(furnitureInsideData.requireAllFurni) {
                    return false;
                }
            }
            else if(!furnitureInsideData.requireAllFurni) {
                return true;
            }
        }

        return false;
    }
}
