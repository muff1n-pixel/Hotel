import WiredCheckbox from "@UserInterface/Common/Dialog/Layouts/Wired/WiredCheckbox";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredInput from "@UserInterface/Common/Dialog/Layouts/Wired/WiredInput";
import WiredRadio from "@UserInterface/Common/Dialog/Layouts/Wired/WiredRadio";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredBotSectionProps = { options?: { name?: boolean; stopFollowing?: boolean; giveHanditemUsingBot?: boolean; }; };

export default function WiredBotSection({ options }: WiredBotSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const botName = customData.common?.bot?.botName ?? "";
    const botStopFollowing = customData.common?.bot?.stopFollowing ?? false;
    const giveHanditemUsingBot = customData.common?.bot?.giveHanditemUsingBot ?? false;
    const setBotName = (value: string) => updateCommonData("bot", (current) => ({
        ...current,
        botName: value
    }));
    const setBotStopFollowing = (value: boolean) => updateCommonData("bot", (current) => ({
        ...current,
        stopFollowing: value
    }));
    const setGiveHanditemUsingBot = (value: boolean) => updateCommonData("bot", (current) => ({
        ...current,
        giveHanditemUsingBot: value
    }));
    const botOptions = options;

    if(!botOptions) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.bot_name")}</b>
                {(botOptions.giveHanditemUsingBot) && (
                    <WiredCheckbox value={giveHanditemUsingBot} onChange={setGiveHanditemUsingBot} label={getTranslation("creator.give_hand_item_using_bot")}/>
                )}
                {(botOptions.name !== false || botOptions.stopFollowing || botOptions.giveHanditemUsingBot) && (
                    (botOptions.giveHanditemUsingBot && !giveHanditemUsingBot)
                        ? null
                        : <WiredInput value={botName} onChange={setBotName}/>
                )}
                {(botOptions.stopFollowing) && (
                    <WiredRadio value={botStopFollowing} onChange={setBotStopFollowing} items={[
                        { value: false, label: getTranslation("creator.start_following") },
                        { value: true, label: getTranslation("creator.stop_following") }
                    ]}/>
                )}
            </WiredSection>
            <WiredDivider/>
        </>
    );
}
