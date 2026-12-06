import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import WiredSlider from "@UserInterface/Common/Dialog/Layouts/Wired/Slider/WiredSlider";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredTimeSectionProps = { options?: { milliseconds?: { minimum?: number; maximum?: number; step?: number; }; seconds?: { minimum?: number; maximum?: number; }; atSeconds?: { minimum?: number; maximum?: number; }; }; };

export default function WiredTimeSection({ options }: WiredTimeSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const timeSeconds = customData.common?.time?.seconds ?? (options?.seconds ? 5 : 0.5);
    const timeAtSeconds = customData.common?.time?.atSeconds ?? 1;
    const setTimeSeconds = (value: number) => updateCommonData("time", (current) => ({ ...current, seconds: value }));
    const setTimeAtSeconds = (value: number) => updateCommonData("time", (current) => ({ ...current, atSeconds: value }));
    const timeOptions = options;

    if(!timeOptions) return null;

    return (
        <>
            {(timeOptions.seconds) && (
                <>
                    <WiredSection>
                        <b>{getTranslation("creator.set_the_time", { count: timeSeconds })}</b>
                        <WiredSlider value={timeSeconds} onChange={setTimeSeconds} min={timeOptions.seconds.minimum ?? 0.5} max={timeOptions.seconds.maximum ?? 60}/>
                    </WiredSection>
                    <WiredDivider/>
                </>
            )}
            {(timeOptions.milliseconds) && (
                <>
                    <WiredSection>
                        <b>{getTranslation("creator.set_the_time_milliseconds", { count: Math.round(timeSeconds * 1000 * 10) / 10 })}</b>
                        <WiredSlider value={timeSeconds * 1000} onChange={(value) => setTimeSeconds(value / 1000)} min={timeOptions.milliseconds.minimum ?? 100} max={timeOptions.milliseconds.maximum ?? 1000} step={timeOptions.milliseconds.step ?? 100}/>
                        <div style={{ fontSize: 11 }}><i>{getTranslation("creator.limited_intervals")}</i></div>
                    </WiredSection>
                    <WiredDivider/>
                </>
            )}
            {(timeOptions.atSeconds) && (
                <>
                    <WiredSection>
                        <b>{getTranslation("creator.set_time", { count: timeAtSeconds })}</b>
                        <WiredSlider value={timeAtSeconds} onChange={setTimeAtSeconds} min={timeOptions.atSeconds.minimum ?? 1} max={timeOptions.atSeconds.maximum ?? 600}/>
                    </WiredSection>
                    <WiredDivider/>
                </>
            )}
        </>
    );
}
