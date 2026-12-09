import RoomFurniture from "../../../RoomFurniture";
import RoomUser from "../../../../Users/RoomUser";
import WiredLogic, { WiredTriggerOptions } from "../WiredLogic";
import WiredTriggerLogic from "../WiredTriggerLogic";

export default class WiredTriggerUserLeavesRoomLogic extends WiredTriggerLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleUserLeftRoom(roomUser: RoomUser): Promise<void> {
        this.handleExecution({ roomUser });
    }

    public shouldTrigger(options?: WiredTriggerOptions): boolean {
        if(!options?.roomUser) {
            return false;
        }

        const userSpecifierData = this.getUserSpecifierData();

        if(userSpecifierData.match === "user") {
            if(options.roomUser.user.model.name === userSpecifierData.matchUser) {
                return true;
            }

            return false;
        }

        return true;
    }
}
