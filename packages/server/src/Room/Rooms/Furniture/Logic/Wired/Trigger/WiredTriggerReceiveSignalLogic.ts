import RoomFurniture from "../../../RoomFurniture";
import WiredTriggerLogic from "../WiredTriggerLogic";
import WiredLogic, { WiredTriggerOptions } from "../WiredLogic";

export default class WiredTriggerReceiveSignalLogic extends WiredTriggerLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleWiredSignal(roomFurniture: RoomFurniture, options?: WiredTriggerOptions): Promise<void> {
        this.handleExecution(options);
    }

    public shouldTrigger(options?: WiredTriggerOptions): boolean {
        const furnitureSelection = this.getFurnitureSelection();

        const roomFurniture = furnitureSelection.find((roomFurniture) => {
            const signalLogic = options?.roomFurniture?.logic;

            if(!(signalLogic instanceof WiredLogic)) {
                return false;
            }

            const signalFurnitureSelection = signalLogic.getFurnitureSelection();

            if(signalFurnitureSelection.includes(roomFurniture)) {
                return true
            }
        });
        
        if(!roomFurniture) {
            return false;
        }

        return true;
    }

    public handleTrigger(options?: WiredTriggerOptions, ...args: any[]): Promise<void> {
        const furnitureSelection = this.getFurnitureSelection();

        const roomFurniture = furnitureSelection.find((roomFurniture) => {
            const signalLogic = options?.roomFurniture?.logic;

            if(!(signalLogic instanceof WiredLogic)) {
                return false;
            }

            const signalFurnitureSelection = signalLogic.getFurnitureSelection();

            if(signalFurnitureSelection.includes(roomFurniture)) {
                return true
            }
        });

        if(!roomFurniture) {
            throw new Error("Signal furniture does not exist.");
        }

        return super.handleTrigger({ ...options, roomFurniture: roomFurniture });
    }
}
