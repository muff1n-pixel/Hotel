import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredConditionLogic from "../WiredConditionLogic";

export default class WiredConditionTriggererMatchesLogic extends WiredConditionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleCondition(options?: WiredTriggerOptions): Promise<boolean> {
        const triggererData = this.getTriggererData();

        if(!triggererData) {
            return false;
        }

        if(triggererData.type === "user") {
            if(!options?.roomUser) {
                return false;
            }

            if(triggererData.anyActor) {
                return true;
            }

            if(options.roomUser.user.model.name.toLowerCase() !== triggererData.actorName) {
                return false;
            }

            return true;
        }

        return false;
    }
}
