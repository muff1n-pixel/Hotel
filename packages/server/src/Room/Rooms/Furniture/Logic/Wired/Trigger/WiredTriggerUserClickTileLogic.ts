import RoomFurniture from "../../../RoomFurniture";
import WiredTriggerLogic from "../WiredTriggerLogic";
import RoomUser from "../../../../Users/RoomUser";
import { RoomPositionData, RoomPositionOffsetData } from "@pixel63/events";
import { WiredTriggerOptions } from "../WiredLogic";

export default class WiredTriggerUserClickTileLogic extends WiredTriggerLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }
    
    public async handleUserClicksTile(roomUser: RoomUser, position: RoomPositionData): Promise<void> {
        this.handleExecution({ roomUser }, position);
    }

    public shouldTrigger(options?: WiredTriggerOptions, position?: RoomPositionData): boolean {
        if(this.roomFurniture.model.data?.common?.furnitureSelection?.furnitureSource === "list" && this.roomFurniture.model.data?.common?.furnitureSelection.furnitureIds.length) {
            if(this.roomFurniture.model.data.common?.furnitureSelection.furnitureIds.some((furnitureId) => this.roomFurniture.room.furnitures.find((furniture) => furniture.model.id === furnitureId)?.isPositionInside(RoomPositionOffsetData.fromJSON(position)))) {
                return true;
            }
        }

        return false;
    }
}
