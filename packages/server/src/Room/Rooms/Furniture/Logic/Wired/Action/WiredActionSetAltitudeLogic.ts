import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";
import { RoomFurnitureMovedData, RoomPositionData } from "@pixel63/events";

export default class WiredActionSetAltitudeLogic extends WiredActionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleAction(options?: WiredTriggerOptions): Promise<void> {
        if(!this.roomFurniture.model.data?.common?.altitude) {
            return;
        }

        const furnitureSelection = this.getFurnitureSelection();
        const altitudeData = this.getAltitudeData();

        let executed = false;

        for(const roomFurniture of furnitureSelection) {
            executed = true;

            let depth = roomFurniture.model.position.depth;

            switch(altitudeData.action) {
                case "increase": {
                    depth += altitudeData.depth;
                    
                    break;
                }

                case "decrease": {
                    depth -= altitudeData.depth;
                    
                    break;
                }

                case "set": {
                    depth = altitudeData.depth;
                    
                    break;
                }
            }

            depth = Math.min(80, depth);
            depth = Math.max(0, depth);

            const position = RoomPositionData.create({
                ...roomFurniture.model.position,
                depth
            });

            await roomFurniture.movePosition(position);
        }

        if(executed) {
            await this.setActive();
        }
    }
}
