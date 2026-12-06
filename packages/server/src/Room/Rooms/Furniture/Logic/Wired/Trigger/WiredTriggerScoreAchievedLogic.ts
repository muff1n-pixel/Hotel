import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredTriggerLogic from "../WiredTriggerLogic";

export default class WiredTriggerScoreAchievedLogic extends WiredTriggerLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleTeamScore(team: string, score: number) {
        this.handleExecution(undefined, team, score);
    }

    public shouldTrigger(options?: WiredTriggerOptions, team?: string, score?: number): boolean {
        if(!this.roomFurniture.model.data?.common?.score) {
            return false;
        }

        if(this.roomFurniture.model.data.common?.score?.score !== score) {
            return false;
        }

        const configuredTeam = this.roomFurniture.model.data.common?.team?.team ?? "any";

        if(configuredTeam !== "any" && configuredTeam !== team) {
            return false;
        }

        return true;
    }
}
