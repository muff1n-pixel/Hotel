import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredRadio from "@UserInterface/Common/Dialog/Layouts/Wired/WiredRadio";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredToggleSectionProps = { options?: object; };

export default function WiredToggleSection({ options }: WiredToggleSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const toggleType = customData.common?.toggle?.toggleType ?? "next";
    const setToggleType = (value: string) => updateCommonData("toggle", (current) => ({ ...current, toggleType: value }));

    if(!options) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.choose_toggle_type")}</b>
                <WiredRadio value={toggleType} onChange={setToggleType} items={[
                    { value: "next", label: getTranslation("creator.toggle_next_state") },
                    { value: "previous", label: getTranslation("creator.toggle_previous_state") }
                ]}/>
            </WiredSection>
            <WiredDivider/>
        </>
    );
}
