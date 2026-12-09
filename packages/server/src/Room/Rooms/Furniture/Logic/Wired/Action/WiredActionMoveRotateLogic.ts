import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";
import { RoomPositionData, RoomPositionOffsetData, WiredCommonMovementData } from "@pixel63/events";

export default class WiredActionMoveRotateLogic extends WiredActionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleAction(options?: WiredTriggerOptions): Promise<void> {
        const furnitureSelection = this.getFurnitureSelection();
        const movementData = this.getMovementData();

        for(const furniture of furnitureSelection) {
            await this.handleFurnitureRotation(furniture, movementData);
            await this.handleFurnitureMovement(furniture, movementData);
        }

        if(furnitureSelection.length > 0) {
            await this.setActive();
        }
    }

    private async handleFurnitureMovement(roomFurniture: RoomFurniture, movementData: WiredCommonMovementData) {
        let offsetPosition: RoomPositionOffsetData | null = null;

        switch(movementData.movement) {
            case "0":
            case "1":
            case "2":
            case "3":
            case "4":
            case "5":
            case "6":
            case "7": {
                offsetPosition = roomFurniture.getOffsetPosition(1, parseInt(movementData.movement));
                
                break;
            }

            case "diagonal": {
                const direction = [2, 6][Math.floor(Math.random() * 2)];

                offsetPosition = roomFurniture.getOffsetPosition(1, direction);

                break;
            }

            case "vertical": {
                const direction = [0, 4][Math.floor(Math.random() * 2)];

                offsetPosition = roomFurniture.getOffsetPosition(1, direction);

                break;
            }

            case "random": {
                const direction = [0, 2, 4, 6][Math.floor(Math.random() * 4)];

                offsetPosition = roomFurniture.getOffsetPosition(1, direction);

                break;
            }
        }

        if(!offsetPosition) {
            return;
        }

        const upmostFurniture = roomFurniture.room.getUpmostFurnitureAtPosition(offsetPosition);

        if(upmostFurniture && !upmostFurniture.model.furniture.flags.stackable) {
            return;
        }

        const upmostDepth = roomFurniture.room.getUpmostDepthAtPosition(offsetPosition, upmostFurniture);

        if(upmostDepth === null) {
            return;
        }
        
        const position = RoomPositionData.create({
            ...offsetPosition,
            depth: upmostDepth
        });

        await roomFurniture.movePosition(position);
    }

    private async handleFurnitureRotation(roomFurniture: RoomFurniture, movementData: WiredCommonMovementData) {
        let direction: number | null = null;

        switch(movementData.rotation) {
            case "clockwise": {
                direction = roomFurniture.getNextDirection();
                
                break;
            }

            case "counter-clockwise": {
                direction = roomFurniture.getPreviousDirection();
                
                break;
            }

            case "random": {
                direction = (Math.floor(Math.random() * 2) === 1)?(roomFurniture.getNextDirection()):(roomFurniture.getPreviousDirection());

                break;
            }
        }

        if(direction === null) {
            return;
        }

        await roomFurniture.setDirection(direction);
    }
}
