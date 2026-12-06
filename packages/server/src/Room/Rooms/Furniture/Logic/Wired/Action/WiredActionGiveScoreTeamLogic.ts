import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";
import { RoomGameConstructor } from "../../../../Games/RoomGame";
import RoomBattleBanzaiGame from "../../../../Games/BattleBanzai/RoomBattleBanzaiGame";
import RoomFreezeGame from "../../../../Games/Freeze/RoomFreezeGame";

export default class WiredActionGiveScoreTeamLogic extends WiredActionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleAction(options?: WiredTriggerOptions): Promise<void> {
        if(!this.roomFurniture.model.data?.common?.score) {
            return;
        }

        const gameConstructor = this.getGameConstructor();

        if(!gameConstructor) {
            return;
        }

        const game = this.roomFurniture.room.games.getGame(gameConstructor);

        if(!game) {
            return;
        }

        if(this.roomFurniture.model.data.common?.score.action === "add") {
            game.giveTeamScore(this.roomFurniture.model.data.common?.team?.team ?? "any", this.roomFurniture.model.data.common?.score?.score ?? 0);
        }
        else if(this.roomFurniture.model.data.common?.score.action === "remove") {
            game.removeTeamScore(this.roomFurniture.model.data.common?.team?.team ?? "any", this.roomFurniture.model.data.common?.score?.score ?? 0);
        }

        await this.setActive();
    }
    
    private getGameConstructor(): RoomGameConstructor | null {
        switch(this.roomFurniture.model.data?.common?.team?.game) {
            case "battle_banzai":
                return RoomBattleBanzaiGame;

            case "freeze":
                return RoomFreezeGame;
        }

        return null;
    }
}
