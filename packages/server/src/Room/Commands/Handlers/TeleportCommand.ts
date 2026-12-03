import UserPermissions from "../../../Game/Users/Permissions/UserPermissions";
import RoomUser from "../../../Room/Rooms/Users/RoomUser";
import Command from "../Command";

export default class TeleportCommand extends Command {
    public validate(roomUser: RoomUser, permissions: UserPermissions): boolean {
        return roomUser.hasRights();
    }

    async handle(roomUser: RoomUser): Promise<void> {
        roomUser.teleporting = !roomUser.teleporting;
    }
}
