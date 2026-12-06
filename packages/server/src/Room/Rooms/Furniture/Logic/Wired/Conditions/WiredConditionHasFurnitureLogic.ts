import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredConditionLogic from "../WiredConditionLogic";
import { RoomPositionOffsetData } from "@pixel63/events";

export default class WiredConditionHasFurnitureLogic extends WiredConditionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleCondition(options?: WiredTriggerOptions): Promise<boolean> {
        if(!this.roomFurniture.model.data?.common?.furnitureSelection) {
            return true;
        }

        for(const furnitureId of this.roomFurniture.model.data.common.furnitureSelection.furnitureIds) {
            const roomFurniture = this.roomFurniture.room.furnitures.find((roomFurniture) => roomFurniture.model.id === furnitureId);

            if(!roomFurniture) {
                continue;
            }

            if(!roomFurniture.room.furnitures.some((roomFurnitureInside) => roomFurnitureInside.model.id !== this.roomFurniture.model.id && roomFurnitureInside.isPositionInside(RoomPositionOffsetData.fromJSON(roomFurniture.model.position)))) {
                if(this.roomFurniture.model.data.common.furnitureInside?.requireAllFurni) {
                    return false;
                }
            }
            else if(!this.roomFurniture.model.data.common.furnitureInside?.requireAllFurni) {
                return true;
            }
        }

        return false;
    }
}
