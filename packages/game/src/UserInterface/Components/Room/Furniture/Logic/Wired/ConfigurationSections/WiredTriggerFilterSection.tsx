import WiredCheckbox from "@UserInterface/Common/Dialog/Layouts/Wired/WiredCheckbox";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import WiredSelection from "@UserInterface/Common/Dialog/Layouts/Wired/Selection/WiredSelection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredTriggerFilterSectionProps = { options?: object; };

export default function WiredTriggerFilterSection({ options }: WiredTriggerFilterSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const triggerFilterAction = customData.common?.triggerFilter?.action ?? "Wave";
    const triggerFilter = customData.common?.triggerFilter?.filter ?? false;
    const triggerFilterId = customData.common?.triggerFilter?.filterId ?? 1;
    const setTriggerFilterAction = (value: string) => updateCommonData("triggerFilter", (current) => ({
        ...current,
        action: value
    }));
    const setTriggerFilter = (value: boolean) => updateCommonData("triggerFilter", (current) => ({
        ...current,
        filter: value
    }));
    const setTriggerFilterId = (value: number) => updateCommonData("triggerFilter", (current) => ({
        ...current,
        filterId: value
    }));

    if(!options) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.action")}</b>
                <WiredSelection value={triggerFilterAction} onChange={setTriggerFilterAction} items={["Wave", "Blow", "Laugh", "Thumbs up", "Awake", "Idle", "Sit", "Stand", "Lay", "Sign", "Dance"].map((action) => ({
                    value: action,
                    label: getTranslation(`creator.actions.${action.toLowerCase().replace(/ /g, "_")}`)
                }))}/>
            </WiredSection>

            {(["Dance", "Sign"].includes(triggerFilterAction)) && <WiredDivider/>}

            {(triggerFilterAction === "Dance") && (
                <WiredSection>
                    <WiredCheckbox value={triggerFilter} onChange={setTriggerFilter} label={getTranslation("creator.filter_by_dance")}/>
                    {(triggerFilter) && (
                        <WiredSelection value={triggerFilterId} onChange={setTriggerFilterId} items={[
                            { value: 1, label: getTranslation("creator.dance") },
                            { value: 2, label: getTranslation("creator.pogo_mogo") },
                            { value: 3, label: getTranslation("creator.duck_funk") },
                            { value: 4, label: getTranslation("creator.the_rollie") }
                        ]}/>
                    )}
                </WiredSection>
            )}

            {(triggerFilterAction === "Sign") && (
                <WiredSection>
                    <WiredCheckbox value={triggerFilter} onChange={setTriggerFilter} label={getTranslation("creator.filter_by_sign")}/>
                    {(triggerFilter) && (
                        <WiredSelection value={triggerFilterId} onChange={setTriggerFilterId} items={Array(10).fill(null).map((_, number) => ({
                            value: number + 1,
                            label: getTranslation("creator.number", { number: number + 1 })
                        }))}/>
                    )}
                </WiredSection>
            )}

            <WiredDivider/>
        </>
    );
}
