import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredConditionLogic from "../WiredConditionLogic";

export default class WiredConditionTriggererMatchesLogic extends WiredConditionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleCondition(options?: WiredTriggerOptions): Promise<boolean> {
        if(this.roomFurniture.model.data?.common?.triggerer?.type === "user") {
            if(!options?.roomUser) {
                return false;
            }

            if(this.roomFurniture.model.data.common.triggerer.anyActor) {
                return true;
            }

            if(options.roomUser.user.model.name.toLowerCase() !== this.roomFurniture.model.data.common.triggerer.actorName) {
                return false;
            }

            return true;
        }

        return false;
    }
}
