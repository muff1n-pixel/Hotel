import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";
import RoomBattleBanzaiGame from "../../../../Games/BattleBanzai/RoomBattleBanzaiGame";
import RoomFreezeGame from "../../../../Games/Freeze/RoomFreezeGame";
import { RoomGameConstructor } from "../../../../Games/RoomGame";
import { WiredCommonTeamData } from "@pixel63/events";

export default class WiredActionJoinTeamLogic extends WiredActionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleAction(options?: WiredTriggerOptions): Promise<void> {
        const teamData = this.getTeamData();

        if(!options?.roomUser) {
            return;
        }

        const gameConstructor = this.getGameConstructor(teamData);

        if(!gameConstructor) {
            return;
        }

        const game = this.roomFurniture.room.games.getOrAddGame(gameConstructor);

        game.players.addPlayer(options.roomUser, teamData.team);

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
