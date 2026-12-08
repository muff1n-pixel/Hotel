import RoomFurnitureLogic, { RoomFurnitureHandleUserChatResult } from "../Interfaces/RoomFurnitureLogic";
import RoomFurniture from "../../RoomFurniture";
import RoomUser from "../../../Users/RoomUser";
import WiredActionLogic from "./WiredActionLogic";
import RoomWired from "../../../Wired/RoomWired";
import Room from "../../../Room";
import { UserFurnitureCustomData_UserFurnitreCustomCommonData } from "@pixel63/events/build/Client/User/Furniture/UserFurnitureCustomData";

export type WiredTriggerOptions = {
    roomUser?: RoomUser;
    roomFurniture?: RoomFurniture;
    signalFurniture?: RoomFurniture;
};

export default class WiredLogic implements RoomFurnitureLogic {
    public lastTriggered: number = 0;
    public room: Room;
    public roomWired: RoomWired;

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

    public getFurnitureInsideData() {
        return this.roomFurniture.getCommonData()?.furnitureInside;
    }

    public getFurnitureStateData() {
        return this.roomFurniture.getCommonData()?.furnitureState;
    }
}
