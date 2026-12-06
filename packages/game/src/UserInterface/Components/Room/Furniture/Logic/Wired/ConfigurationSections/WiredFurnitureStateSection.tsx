import { WiredCommonFurniStateFurnitureData } from "@pixel63/events";
import WiredCheckbox from "@UserInterface/Common/Dialog/Layouts/Wired/WiredCheckbox";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredFurniturePicker from "@UserInterface/Common/Dialog/Layouts/Wired/WiredFurniturePicker";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredFurnitureStateSectionProps = { options?: object; };

export default function WiredFurnitureStateSection({ options }: WiredFurnitureStateSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const furnitureState = customData.common?.furnitureState;
    const furnitureStateMatchState = furnitureState?.matchState ?? false;
    const furnitureStateMatchDirection = furnitureState?.matchDirection ?? false;
    const furnitureStateMatchPosition = furnitureState?.matchPosition ?? false;
    const furnitureStateMatchAltitude = furnitureState?.matchAltitude ?? false;
    const furnitureStateIds = furnitureState?.furniture.map((furniture) => furniture.furnitureId) ?? [];
    const setFurnitureStateMatchState = (value: boolean) => updateCommonData("furnitureState", (current) => ({ ...current, matchState: value }));
    const setFurnitureStateMatchDirection = (value: boolean) => updateCommonData("furnitureState", (current) => ({ ...current, matchDirection: value }));
    const setFurnitureStateMatchPosition = (value: boolean) => updateCommonData("furnitureState", (current) => ({ ...current, matchPosition: value }));
    const setFurnitureStateMatchAltitude = (value: boolean) => updateCommonData("furnitureState", (current) => ({ ...current, matchAltitude: value }));
    const setFurnitureStateIds = (value: string[]) => updateCommonData("furnitureState", (current) => ({
        ...current,
        furniture: value.map((furnitureId) => WiredCommonFurniStateFurnitureData.create({ furnitureId }))
    }));

    if(!options) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.furni_states_to_match")}</b>
                <WiredCheckbox value={furnitureStateMatchState} onChange={setFurnitureStateMatchState} label={getTranslation("creator.current_furni_state")}/>
                <WiredCheckbox value={furnitureStateMatchDirection} onChange={setFurnitureStateMatchDirection} label={getTranslation("creator.current_direction")}/>
                <WiredCheckbox value={furnitureStateMatchPosition} onChange={setFurnitureStateMatchPosition} label={getTranslation("creator.current_position")}/>
                <WiredCheckbox value={furnitureStateMatchAltitude} onChange={setFurnitureStateMatchAltitude} label={getTranslation("creator.current_altitude")}/>
            </WiredSection>
            <WiredDivider/>
            <WiredFurniturePicker value={furnitureStateIds} onChange={setFurnitureStateIds} maxFurniture={20}/>
            <WiredDivider/>
        </>
    );
}
