import RoomFurnitureLogic, { RoomFurnitureHandleUserChatResult } from "../Interfaces/RoomFurnitureLogic";
import RoomFurniture from "../../RoomFurniture";
import RoomUser from "../../../Users/RoomUser";
import WiredActionLogic from "./WiredActionLogic";
import RoomWired from "../../../Wired/RoomWired";
import Room from "../../../Room";
import { UserFurnitureCustomData_UserFurnitreCustomCommonData } from "@pixel63/events/build/Client/User/Furniture/UserFurnitureCustomData";
import MissingWiredConfigurationError from "./Errors/MissingWiredConfigurationError";
import InvalidWiredConfigurationError from "./Errors/InvalidWiredConfigurationError";

export type WiredTriggerOptions = {
    roomUser?: RoomUser;
    roomFurniture?: RoomFurniture;
    signalFurniture?: RoomFurniture;
};

export default class WiredLogic implements RoomFurnitureLogic {
    public lastTriggered: number = 0;
    public room: Room;
    public roomWired: RoomWired;
    private executed: boolean = false;

    constructor(public readonly roomFurniture: RoomFurniture) {
        this.room = this.roomFurniture.room;
        this.roomWired = this.roomFurniture.room.wired;

        this.roomFurniture.setAnimation(0);
    }

    public handleDataChanged?(roomUser: RoomUser): void;

    public async handleActionsInterval(): Promise<void> {
        if(this.roomFurniture.model.animation !== 0) {
            const elapsed = performance.now() - this.lastTriggered;

            if(elapsed >= 1500) {
                this.roomFurniture.setAnimation(0);
            }
        }
    }

    public getConnectedWired() {
        const furniture = this.roomFurniture.room.furnitures.find((furniture) => 
            furniture.model.id !== this.roomFurniture.model.id
            && furniture.model.position.row === this.roomFurniture.model.position.row
            && furniture.model.position.column === this.roomFurniture.model.position.column
            && (Math.round(furniture.model.position.depth * 100) / 100) === (Math.round((this.roomFurniture.model.position.depth + this.roomFurniture.model.furniture.dimensions.depth + 0.0001) * 100) / 100)
        );

        if(!furniture) {
            return null;
        }

        if(!(furniture.logic instanceof WiredLogic)) {
            return null;
        }

        return furniture.logic;
    }

    public async setActive() {
        this.lastTriggered = performance.now();
        this.roomFurniture.setAnimation(101);
    }

    public setExecuted() {
        this.executed = true;
    }

    public async handleExecuted() {
        if(this.executed) {
            await this.setActive();
        }

        this.executed = false;
    }

    public getTriggererData() {
        return this.roomFurniture.getCommonData()?.triggerer;
    }

    public getCommonDelayData() {
        return this.roomFurniture.model.data?.common?.delay;
    }

    public getDirectionsData() {
        return this.roomFurniture.getCommonData()?.directions;
    }

    public getFurnitureSelectionData() {
        return this.roomFurniture.getCommonData()?.furnitureSelection;
    }

    public getFurnitureSelection(): RoomFurniture[] {
        const furnitureSelectionData = this.getFurnitureSelectionData();

        if(!furnitureSelectionData) {
            return [];
        }

        if(furnitureSelectionData.furnitureSource === "list") {
            return this.roomFurniture.room.furnitures.filter((roomFurniture) => furnitureSelectionData.furnitureIds.includes(roomFurniture.model.id));
        }

        return [];
    }

    public getTargetFurnitureSelection(): RoomFurniture[] {
        const furnitureSelectionData = this.getFurnitureSelectionData();

        if(!furnitureSelectionData) {
            return [];
        }

        return this.roomFurniture.room.furnitures.filter((roomFurniture) => furnitureSelectionData.targetFurnitureIds.includes(roomFurniture.model.id));
    }

    public getTriggerStateData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.triggerState) {
            throw new MissingWiredConfigurationError();
        }

        return data.triggerState;
    }

    public getFurnitureInsideData() {
        return this.roomFurniture.getCommonData()?.furnitureInside;
    }

    public getFurnitureStateData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.furnitureState) {
            throw new MissingWiredConfigurationError();
        }

        return data.furnitureState;
    }

    public getUserSpecifierData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.userSpecifier) {
            throw new MissingWiredConfigurationError();
        }

        return data.userSpecifier;
    }

    public getToggleData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.toggle) {
            throw new MissingWiredConfigurationError();
        }

        return data.toggle;
    }

    public getTimeData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.time) {
            throw new MissingWiredConfigurationError();
        }

        return data.time;
    }

    public getAltitudeData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.altitude) {
            throw new MissingWiredConfigurationError();
        }

        return data.altitude;
    }

    public getMovementData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.movement) {
            throw new MissingWiredConfigurationError();
        }

        return data.movement;
    }

    public getDirectionData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.direction) {
            throw new MissingWiredConfigurationError();
        }

        return data.direction;
    }

    public getClockData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.clock) {
            throw new MissingWiredConfigurationError();
        }

        return data.clock;
    }

    public getBotData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.bot) {
            throw new MissingWiredConfigurationError();
        }

        return data.bot;
    }

    public getBot() {
        const data = this.getBotData();

        const bot = this.roomFurniture.room.bots.find((bot) => bot.model.name.toLowerCase() === data.botName.toLowerCase());

        if(!bot) {
            throw new InvalidWiredConfigurationError();
        }

        return bot;
    }

    public getFigureConfigurationData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.figureConfiguration) {
            throw new MissingWiredConfigurationError();
        }

        return data.figureConfiguration;
    }

    public getUserMessageData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.userMessage) {
            throw new MissingWiredConfigurationError();
        }

        return data.userMessage;
    }

    public getLogData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.log) {
            throw new MissingWiredConfigurationError();
        }

        return data.log;
    }

    public getClickConfigurationData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.clickConfiguration) {
            throw new MissingWiredConfigurationError();
        }

        return data.clickConfiguration;
    }

    public getFreezeData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.freeze) {
            throw new MissingWiredConfigurationError();
        }

        return data.freeze;
    }

    public getHanditemData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.handitem) {
            throw new MissingWiredConfigurationError();
        }

        return data.handitem;
    }

    public getScoreData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.score) {
            throw new MissingWiredConfigurationError();
        }

        return data.score;
    }

    public getTeamData() {
        const data = this.roomFurniture.getCommonData();

        if(!data?.team) {
            throw new MissingWiredConfigurationError();
        }

        return data.team;
    }
}
