import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import WiredSelection from "@UserInterface/Common/Dialog/Layouts/Wired/Selection/WiredSelection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredLogSectionProps = { options?: object; };

export default function WiredLogSection({ options }: WiredLogSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const logLevel = customData.common?.log?.level ?? "INFO";
    const setLogLevel = (value: string) => updateCommonData("log", (current) => ({ ...current, level: value }));

    if(!options) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.log_level")}</b>
                <WiredSelection value={logLevel} onChange={setLogLevel} items={["INFO", "WARN", "ERROR"].map((value) => ({ value, label: value }))}/>
            </WiredSection>
            <WiredDivider/>
        </>
    );
}
