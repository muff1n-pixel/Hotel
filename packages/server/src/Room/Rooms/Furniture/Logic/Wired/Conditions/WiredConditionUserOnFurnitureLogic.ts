import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredConditionLogic from "../WiredConditionLogic";
import { RoomPositionOffsetData } from "@pixel63/events";

export default class WiredConditionUserOnFurnitureLogic extends WiredConditionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleCondition(options?: WiredTriggerOptions): Promise<boolean> {
        const furnitureSelection = this.getFurnitureSelection();

        if(!options?.roomUser) {
            return true;
        }

        for(const roomFurniture of furnitureSelection) {
            if(!roomFurniture.isPositionInside(RoomPositionOffsetData.fromJSON(options.roomUser.position))) {
                return false;
            }
        }

        return true;
    }
}
