import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredConditionLogic from "../WiredConditionLogic";
import { RoomPositionOffsetData } from "@pixel63/events";

export default class WiredConditionFurniHasUserLogic extends WiredConditionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleCondition(options?: WiredTriggerOptions): Promise<boolean> {
        const furnitureSelection = this.getFurnitureSelection();
        const furnitureInsideData = this.getFurnitureInsideData();

        if(!furnitureInsideData) {
            return false;
        }

        for(const roomFurniture of furnitureSelection) {
            if(!roomFurniture.room.users.some((roomUser) => roomFurniture.isPositionInside(RoomPositionOffsetData.fromJSON(roomUser.position)))) {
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
