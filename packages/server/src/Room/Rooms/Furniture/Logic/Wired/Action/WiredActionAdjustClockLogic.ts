import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";
import RoomFurnitureGameTimerLogic from "../../Games/RoomFurnitureGameTimerLogic";

export default class WiredActionAdjustClockLogic extends WiredActionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleAction(options?: WiredTriggerOptions): Promise<void> {
        const clockData = this.getClockData();

        const seconds = (clockData.minutes * 60) + clockData.seconds;

        const furnitureSelection = this.getFurnitureSelection();

        for(const roomFurniture of furnitureSelection) {
            if(!(roomFurniture.logic instanceof RoomFurnitureGameTimerLogic)) {
                continue;
            }

            switch(clockData.action) {
                case "increase": {
                    await roomFurniture.logic.increase(seconds);
                    
                    break;
                }

                case "decrease": {
                    await roomFurniture.logic.decrease(seconds);
                    
                    break;
                }

                case "set": {
                    await roomFurniture.logic.set(seconds);
                    
                    break;
                }
            }

            this.setExecuted();
        }

        await this.setExecuted();
    }
}
