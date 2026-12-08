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

        const furnitureSelectionData = this.getFurnitureSelectionData();
        const furnitureSelection = this.getFurnitureSelection();

        const roomFurniture = furnitureSelection.find((roomFurniture) => roomFurniture.model.id === options.roomFurniture?.model.id);

        if(roomFurniture) {
            if(this.roomFurniture.model.data?.common?.triggerState?.trigger === "all") {
                return true;
            }
            else if(this.roomFurniture.model.data?.common?.triggerState?.trigger === "state") {
                const index = furnitureSelectionData?.furnitureIds.findIndex((furnitureId) => furnitureId === roomFurniture.model.id) ?? -1;

                if(index === -1) {
                    return false;
                }

                const expectedState = this.roomFurniture.model.data.common?.triggerState?.furnitureTriggerStates.at(index);

                if(expectedState !== undefined) {
                    if(options.roomFurniture.model.animation === expectedState) {
                        return true;
                    }
                }
            }
        }

        return false;
    }
}
