import RoomFurniture from "../../../RoomFurniture";
import { WiredTriggerOptions } from "../WiredLogic";
import WiredActionLogic from "../WiredActionLogic";

export default class WiredActionGiveScoreLogic extends WiredActionLogic {
    constructor(roomFurniture: RoomFurniture) {
        super(roomFurniture);
    }

    public async handleAction(options?: WiredTriggerOptions): Promise<void> {
        if(!options?.roomUser) {
            return;
        }

        const scoreData = this.getScoreData();

        for(const game of this.roomFurniture.room.games.getAllGames()) {
            if(!game.players.hasPlayer(options.roomUser)) {
                continue;
            }

            if(scoreData.action === "add") {
                game.players.givePlayerScore(options.roomUser, scoreData.score);
            }
            else if(scoreData.action === "remove") {
                game.players.removePlayerScore(options.roomUser, scoreData.score);
            }
        }

        await this.setActive();
    }
}
