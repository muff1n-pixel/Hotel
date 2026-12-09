import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";
import { RoomWiredLogLevel } from "../../../../Wired/Interfaces/RoomWiredLogLevel";

export default class WiredActionLogLogic extends WiredActionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleAction(options?: WiredTriggerOptions): Promise<void> {
        const logData = this.getLogData();
        const userMessageData = this.getUserMessageData();

        this.roomWired.addLog(logData.level as RoomWiredLogLevel, "", userMessageData.message ?? "");
    }
}
