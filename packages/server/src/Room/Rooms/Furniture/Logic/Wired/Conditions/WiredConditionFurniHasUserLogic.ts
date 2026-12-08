import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredConditionLogic from "../WiredConditionLogic";
import { RoomPositionOffsetData } from "@pixel63/events";

export default class WiredConditionFurniHasUserLogic extends WiredConditionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleCondition(options?: WiredTriggerOptions): Promise<boolean> {
        const furnitureSelectionData = this.getFurnitureSelectionData();
        const furnitureInsideData = this.getFurnitureInsideData();

        if(!furnitureSelectionData || !furnitureInsideData) {
            return false;
        }

        for(const furnitureId of furnitureSelectionData.furnitureIds) {
            const roomFurniture = this.roomFurniture.room.furnitures.find((roomFurniture) => roomFurniture.model.id === furnitureId);

            if(!roomFurniture) {
                continue;
            }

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
