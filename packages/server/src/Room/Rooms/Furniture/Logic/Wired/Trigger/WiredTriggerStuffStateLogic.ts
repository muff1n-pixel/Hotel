import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredTriggerLogic from "../WiredTriggerLogic";

export default class WiredTriggerStuffStateLogic extends WiredTriggerLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleFurnitureAnimationChange(roomFurniture: RoomFurniture): Promise<void> {
        this.handleExecution({ roomFurniture });
    }

    public shouldTrigger(options?: WiredTriggerOptions): boolean {
        if(!options?.roomFurniture) {
            return false;
        }

        if(this.roomFurniture.model.data?.common?.furnitureSelection?.furnitureSource === "list" && this.roomFurniture.model.data?.common?.furnitureSelection.furnitureIds.length) {
            const index = this.roomFurniture.model.data.common?.furnitureSelection?.furnitureIds.indexOf(options.roomFurniture.model.id);

            if(index !== -1) {
                if(this.roomFurniture.model.data.common?.triggerState?.trigger === "all") {
                    return true;
                }
                else if(this.roomFurniture.model.data.common?.triggerState?.trigger === "state") {
                    const expectedState = this.roomFurniture.model.data.common?.triggerState?.furnitureTriggerStates.at(index);

                    if(expectedState !== undefined) {
                        if(options.roomFurniture.model.animation === expectedState) {
                            return true;
                        }
                    }
                }
            }
        }

        return false;
    }
}
