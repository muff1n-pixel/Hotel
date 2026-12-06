import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredRadio from "@UserInterface/Common/Dialog/Layouts/Wired/WiredRadio";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredTriggerStateSectionProps = { options?: object; };

export default function WiredTriggerStateSection({ options }: WiredTriggerStateSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const triggerState = customData.common?.triggerState?.trigger ?? "all";
    const setTriggerState = (value: string) => updateCommonData("triggerState", (current) => ({
        ...current,
        trigger: value
    }));

    if(!options) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.select_options")}</b>
                <WiredRadio value={triggerState} onChange={setTriggerState} items={[
                    { label: getTranslation("creator.trigger_all_states"), value: "all" },
                    { label: getTranslation("creator.trigger_current_state"), value: "current" }
                ]}/>
            </WiredSection>
            <WiredDivider/>
        </>
    );
}
