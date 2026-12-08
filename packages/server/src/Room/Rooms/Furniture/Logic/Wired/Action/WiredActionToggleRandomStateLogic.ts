import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";

export default class WiredActionToggleRandomStateLogic extends WiredActionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleAction(options?: WiredTriggerOptions): Promise<void> {
        const furnitureSelection = this.getFurnitureSelection();

        let executed = false;

        for(const roomFurniture of furnitureSelection) {
            executed = true;

            const nextState = roomFurniture.model.furniture.animations[Math.floor(Math.random() * roomFurniture.model.furniture.animations.length)];

            if(nextState === undefined) {
                continue;
            }

            if(roomFurniture.model.animation === nextState) {
                continue;
            }

            roomFurniture.setAnimation(nextState);
        }

        if(executed) {
            await this.setActive();
        }
    }
}
