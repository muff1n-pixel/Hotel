import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";
import { RoomPositionData } from "@pixel63/events";

export default class WiredActionMatchToPositionStateLogic extends WiredActionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleAction(options?: WiredTriggerOptions): Promise<void> {
        const furnitureStateData = this.getFurnitureStateData();

        let executed: boolean = false;

        for(const furniture of furnitureStateData.furniture) {
            const roomFurniture = this.roomFurniture.room.furnitures.find((roomFurniture) => roomFurniture.model.id === furniture.furnitureId);

            if(!roomFurniture) {
                continue;
            }

            if(furnitureStateData.matchState) {
                roomFurniture.setAnimation(furniture.animation);
            }
            
            if(furnitureStateData.matchDirection) {
                await roomFurniture.setDirection(furniture.direction);
            }
            
            if(furnitureStateData.matchPosition && furniture.position) {
                const position = RoomPositionData.fromJSON(furniture.position);

                if(!furnitureStateData.matchAltitude) {
                    position.depth = roomFurniture.model.position.depth;
                }

                await roomFurniture.movePosition(position);
            }
            else if(furnitureStateData.matchAltitude && furniture.position) {
                const position = RoomPositionData.fromJSON(roomFurniture.model.position);

                position.depth = furniture.position.depth;

                await roomFurniture.movePosition(position);
            }

            executed = true;
        }

        if(executed) {
            await this.setActive();
        }
    }
}
