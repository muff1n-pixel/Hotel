import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";
import { RoomGameConstructor } from "../../../../Games/RoomGame";
import RoomBattleBanzaiGame from "../../../../Games/BattleBanzai/RoomBattleBanzaiGame";
import RoomFreezeGame from "../../../../Games/Freeze/RoomFreezeGame";
import { WiredCommonTeamData } from "@pixel63/events";

export default class WiredActionGiveScoreTeamLogic extends WiredActionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleAction(options?: WiredTriggerOptions): Promise<void> {
        const scoreData = this.getScoreData();
        const teamData = this.getTeamData();

        const gameConstructor = this.getGameConstructor(teamData);

        if(!gameConstructor) {
            return;
        }

        const game = this.roomFurniture.room.games.getGame(gameConstructor);

        if(!game) {
            return;
        }

        if(scoreData.action === "add") {
            game.giveTeamScore(teamData.team ?? "any", scoreData?.score ?? 0);
        }
        else if(scoreData.action === "remove") {
            game.removeTeamScore(teamData.team ?? "any", scoreData?.score ?? 0);
        }

        await this.setActive();
    }
    
    private getGameConstructor(teamData: WiredCommonTeamData): RoomGameConstructor | null {
        switch(teamData.game) {
            case "battle_banzai":
                return RoomBattleBanzaiGame;

            case "freeze":
                return RoomFreezeGame;
        }

        return null;
    }
}
