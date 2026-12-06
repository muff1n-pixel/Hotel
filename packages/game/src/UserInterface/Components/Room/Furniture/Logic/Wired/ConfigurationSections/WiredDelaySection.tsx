import WiredDelay from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDelay";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredDelaySectionProps = { options?: object; };

export default function WiredDelaySection({ options }: WiredDelaySectionProps) {
    const { customData, updateCommonData } = useWiredConfigurationDialog();
    const delayInSeconds = customData.common?.delay?.delayInSeconds ?? 0;
    const setDelayInSeconds = (value: number) => updateCommonData("delay", (current) => ({
        ...current,
        delayInSeconds: value
    }));

    if(!options) return null;

    return (
        <>
            <WiredDelay value={delayInSeconds} onChange={setDelayInSeconds}/>
            <WiredDivider/>
        </>
    );
}
