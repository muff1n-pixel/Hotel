import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredConditionLogic from "../WiredConditionLogic";

export default class WiredConditionUserDirectionMatchesLogic extends WiredConditionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleCondition(options?: WiredTriggerOptions): Promise<boolean> {
        const directionsData = this.getDirectionsData();

        if(!directionsData?.directions.length) {
            return false;
        }

        if(!this.roomFurniture.model.data?.common?.userTriggerer) {
            return false;
        }

        if(!options?.roomUser) {
            return false;
        }

        return true;
    }
}
