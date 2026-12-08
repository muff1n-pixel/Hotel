import RoomFurniture from "../../../RoomFurniture";
import WiredTriggerLogic from "../WiredTriggerLogic";
import RoomUser from "../../../../Users/RoomUser";
import { WiredTriggerOptions } from "../WiredLogic";

export default class WiredTriggerUserWalksOnFurnitureLogic extends WiredTriggerLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }
    

    public async handleUserWalksOnFurniture(roomUser: RoomUser, roomFurniture: RoomFurniture): Promise<void> {
        this.handleExecution({ roomFurniture, roomUser });
    }

    public shouldTrigger(options?: WiredTriggerOptions): boolean {
        if(!options?.roomFurniture) {
            return false;
        }

        const furnitureSelection = this.getFurnitureSelection();

        if(furnitureSelection.some((roomFurniture) => roomFurniture.model.id === options.roomFurniture?.model.id)) {
            return true;
        }

        return false;
    }
}
