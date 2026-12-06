import { RoomFurnitureLogicDialogProps } from "../../RoomFurnitureLogicDialog";
import WiredConfigurationDialog from "../WiredConfigurationDialog";

export default function WiredActionJoinTeamDialog({ data, onClose }: RoomFurnitureLogicDialogProps) {
    return (
        <WiredConfigurationDialog data={data} onClose={onClose} options={{ team: { allowAny: false, game: true }, delay: {} }}/>
    );
}
