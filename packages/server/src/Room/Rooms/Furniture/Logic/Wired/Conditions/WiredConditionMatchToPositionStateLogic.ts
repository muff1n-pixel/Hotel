import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredConditionLogic from "../WiredConditionLogic";

export default class WiredConditionMatchToPositionStateLogic extends WiredConditionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleCondition(options?: WiredTriggerOptions): Promise<boolean> {
        const furnitureStateData = this.getFurnitureStateData();

        if(!furnitureStateData) {
            return true;
        }

        for(const furniture of furnitureStateData.furniture) {
            const roomFurniture = this.roomFurniture.room.furnitures.find((roomFurniture) => roomFurniture.model.id === furniture.furnitureId);

            if(!roomFurniture) {
                continue;
            }

            if(furnitureStateData.matchState) {
                if(roomFurniture.model.animation !== furniture.animation) {
                    return false;
                }
            }
            
            if(furnitureStateData.matchDirection) {
                if(roomFurniture.model.direction !== furniture.direction) {
                    return false;
                }
            }
            
            if(furnitureStateData.matchPosition) {
                if(roomFurniture.model.position.row !== furniture.position?.row || roomFurniture.model.position.column !== furniture.position?.column) {
                    return false;
                }
            }

            if(furnitureStateData.matchAltitude) {
                if(roomFurniture.model.position.depth !== furniture.position?.depth) {
                    return false;
                }
            }
        }

        return true;
    }
}
