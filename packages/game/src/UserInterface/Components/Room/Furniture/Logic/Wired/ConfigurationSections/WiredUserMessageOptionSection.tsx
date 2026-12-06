import WiredCheckbox from "@UserInterface/Common/Dialog/Layouts/Wired/WiredCheckbox";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredInput from "@UserInterface/Common/Dialog/Layouts/Wired/WiredInput";
import WiredRadio from "@UserInterface/Common/Dialog/Layouts/Wired/WiredRadio";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredUserMessageOptionSectionProps = { options?: { type?: boolean; message?: { label?: string; placeholder?: string; }; hideMessage?: boolean; onlyRoomOwner?: boolean; shout?: boolean; whisper?: boolean; }; };

export default function WiredUserMessageOptionSection({ options }: WiredUserMessageOptionSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const userMessage = customData.common?.userMessage;
    const userMessageType = userMessage?.type ?? "match";
    const userMessageMessage = userMessage?.message ?? "";
    const userMessageHideMessage = userMessage?.hideMessage ?? true;
    const userMessageOnlyRoomOwner = userMessage?.onlyRoomOwner ?? false;
    const userMessageShout = userMessage?.shout ?? false;
    const userMessageWhisper = userMessage?.whisper ?? false;
    const setUserMessageType = (value: string) => updateCommonData("userMessage", (current) => ({ ...current, type: value }));
    const setUserMessageMessage = (value: string) => updateCommonData("userMessage", (current) => ({ ...current, message: value }));
    const setUserMessageHideMessage = (value: boolean) => updateCommonData("userMessage", (current) => ({ ...current, hideMessage: value }));
    const setUserMessageOnlyRoomOwner = (value: boolean) => updateCommonData("userMessage", (current) => ({ ...current, onlyRoomOwner: value }));
    const setUserMessageShout = (value: boolean) => updateCommonData("userMessage", (current) => ({ ...current, shout: value }));
    const setUserMessageWhisper = (value: boolean) => updateCommonData("userMessage", (current) => ({ ...current, whisper: value }));
    const userMessageOptions = options;
    const defaultUserMessage = userMessageOptions && (Object.keys(userMessageOptions).length === 0);

    if(!userMessageOptions) return null;

    return (
        <>
            {(userMessageOptions.message || defaultUserMessage) && (
                <>
                    <WiredSection>
                        <b>{getTranslation(`creator.${userMessageOptions.message?.label ?? (defaultUserMessage ? "what_is_said" : "message")}`)}</b>
                        <WiredInput
                            placeholder={userMessageOptions.message?.placeholder ? getTranslation(`creator.${userMessageOptions.message.placeholder}`) : (defaultUserMessage ? getTranslation("creator.enter_message_keyword") : undefined)}
                            readonly={(defaultUserMessage && userMessageType === "match_all")}
                            value={(defaultUserMessage && userMessageType === "match_all")?(""):(userMessageMessage)}
                            onChange={setUserMessageMessage}
                        />
                    </WiredSection>
                    <WiredDivider/>
                </>
            )}
            {(userMessageOptions.type || defaultUserMessage) && (
                <>
                    <WiredSection>
                        <b>{getTranslation("creator.choose_type")}</b>
                        <WiredRadio value={userMessageType} onChange={setUserMessageType} items={[
                            { label: getTranslation("creator.contains_keyword"), value: "keyword" },
                            { label: getTranslation("creator.exact_match"), value: "match" },
                            { label: getTranslation("creator.match_all_text"), value: "match_all" }
                        ]}/>
                    </WiredSection>
                    <WiredDivider/>
                </>
            )}
            {(userMessageOptions.hideMessage || userMessageOptions.onlyRoomOwner || defaultUserMessage) && (
                <>
                    <WiredSection>
                        <b>{getTranslation("creator.select_options")}</b>
                        {(userMessageOptions.hideMessage || defaultUserMessage) && <WiredCheckbox value={userMessageHideMessage} onChange={setUserMessageHideMessage} label={getTranslation("creator.hide_trigger_message")}/>}
                        {(userMessageOptions.onlyRoomOwner || defaultUserMessage) && <WiredCheckbox value={userMessageOnlyRoomOwner} onChange={setUserMessageOnlyRoomOwner} label={getTranslation("creator.only_room_owner")}/>}
                    </WiredSection>
                    <WiredDivider/>
                </>
            )}
            {(userMessageOptions.shout) && (
                <>
                    <WiredSection>
                        <WiredRadio value={userMessageShout} onChange={setUserMessageShout} items={[
                            { value: false, label: getTranslation("creator.talk") },
                            { value: true, label: getTranslation("creator.shout") }
                        ]}/>
                    </WiredSection>
                    <WiredDivider/>
                </>
            )}
            {(userMessageOptions.whisper) && (
                <>
                    <WiredSection>
                        <WiredRadio value={userMessageWhisper} onChange={setUserMessageWhisper} items={[
                            { value: false, label: getTranslation("creator.talk") },
                            { value: true, label: getTranslation("creator.whisper") }
                        ]}/>
                    </WiredSection>
                    <WiredDivider/>
                </>
            )}
        </>
    );
}
