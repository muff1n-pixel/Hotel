import RoomFurniture from "../../../RoomFurniture";
import WiredTriggerLogic from "../WiredTriggerLogic";

export default class WiredTriggerPeriodicallyLogic extends WiredTriggerLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleActionsInterval(): Promise<void> {
        await super.handleActionsInterval();
        
        this.handleExecution();
    }

    public shouldTrigger() {
        const elapsed = performance.now() - this.lastTriggered;

        const timeData = this.getTimeData();

        if(elapsed < timeData.seconds * 1000) {
            return false;
        }

        return true;
    }
}
