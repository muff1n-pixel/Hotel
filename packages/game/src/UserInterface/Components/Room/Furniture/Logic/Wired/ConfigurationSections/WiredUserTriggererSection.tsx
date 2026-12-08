import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";
import WiredUserSource from "@UserInterface/Common/Dialog/Layouts/Wired/WiredUserSource";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import WiredRadio from "@UserInterface/Common/Dialog/Layouts/Wired/WiredRadio";
import { useTranslation } from "react-i18next";

export type WiredUserTriggererSectionProps = { options?: {}; };

export default function WiredUserTriggererSection({ options }: WiredUserTriggererSectionProps) {
    const [getTranslation] = useTranslation("wired");
    const { customData, updateCommonData } = useWiredConfigurationDialog();

    const allOfTheUsers = customData.common?.userTriggerer?.allOfTheUsers ?? true;
    const setAllOfTheUsers = (value: boolean) => updateCommonData("userTriggerer", (current) => ({
        ...current,
        allOfTheUsers: value
    }));

    const usersSource = customData.common?.userTriggerer?.usersSource ?? "triggerer";
    const setUsersSource = (value: string) => updateCommonData("userTriggerer", (current) => ({
        ...current,
        usersSource: value
    }));

    if(!options) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.allow_trigger_if")}</b>
                <WiredRadio value={allOfTheUsers} onChange={setAllOfTheUsers} items={[
                    { value: true, label: getTranslation("creator.if_all_matches", { type: getTranslation('user_plural').toLowerCase() }) },
                    { value: false, label: getTranslation("creator.if_one_matches", { type: getTranslation('user_plural').toLowerCase() }) }
                ]}/>
            </WiredSection>
            <WiredDivider/>

            <WiredUserSource value={usersSource} onChange={setUsersSource}/>
            <WiredDivider/>
        </>
    );
}
