import { RoomFurnitureLogicDialogProps } from "../../RoomFurnitureLogicDialog";
import WiredConfigurationDialog from "../WiredConfigurationDialog";

export default function WiredActionGiveScoreTeamDialog({ data, onClose }: RoomFurnitureLogicDialogProps) {
    return (
        <WiredConfigurationDialog data={data} onClose={onClose} options={{ score: { action: true, minimum: 0, maximum: 1000 }, team: { allowAny: false, game: true }, delay: {} }}/>
    );
}
