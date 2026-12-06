import WiredCheckbox from "@UserInterface/Common/Dialog/Layouts/Wired/WiredCheckbox";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import WiredSelection from "@UserInterface/Common/Dialog/Layouts/Wired/Selection/WiredSelection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";
import WiredInput from "@UserInterface/Common/Dialog/Layouts/Wired/WiredInput";
import WiredRadio from "@UserInterface/Common/Dialog/Layouts/Wired/WiredRadio";

export type WiredTriggererSectionProps = { options?: object; };

export default function WiredTriggererSection({ options }: WiredTriggererSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const triggererType = customData.common?.triggerer?.type ?? "user";
    const triggererAnyActor = customData.common?.triggerer?.anyActor ?? true;
    const triggererActorName = customData.common?.triggerer?.actorName ?? '';
    const setTriggererType = (value: string) => updateCommonData("triggerer", (current) => ({
        ...current,
        type: value
    }));
    const setTriggererAnyActor = (value: boolean) => updateCommonData("triggerer", (current) => ({
        ...current,
        anyActor: value
    }));
    const setTriggererActorName = (value: string) => updateCommonData("triggerer", (current) => ({
        ...current,
        actorName: value
    }));

    if(!options) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.actor_type")}</b>

                <WiredSelection value={triggererType} onChange={setTriggererType} items={[
                    { value: 'user', label: getTranslation("creator.user") },
                    { value: 'pet', label: getTranslation("creator.pet") },
                    { value: 'bot', label: getTranslation("creator.bot") }
                ]}/>
            </WiredSection>

            <WiredDivider/>
            
            <WiredSection>
                <b>{getTranslation("creator.triggerer_name")}</b>

                <WiredRadio value={triggererAnyActor} onChange={setTriggererAnyActor} items={[
                    { value: true, label: getTranslation("creator.any_actor") },
                    { value: false, label: getTranslation("creator.specific_actor") }
                ]}/>

                {(!triggererAnyActor) && (
                    <WiredInput
                        value={triggererActorName}
                        onChange={setTriggererActorName}
                    />
                )}
            </WiredSection>

            <WiredDivider/>
        </>
    );
}
