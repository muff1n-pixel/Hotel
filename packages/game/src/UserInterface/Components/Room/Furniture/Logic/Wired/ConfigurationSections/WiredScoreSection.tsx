import FlexLayout from "@UserInterface/Common/Layouts/FlexLayout";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredInput from "@UserInterface/Common/Dialog/Layouts/Wired/WiredInput";
import WiredRadio from "@UserInterface/Common/Dialog/Layouts/Wired/WiredRadio";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import WiredSlider from "@UserInterface/Common/Dialog/Layouts/Wired/Slider/WiredSlider";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredScoreSectionProps = { options?: { action?: boolean; minimum?: number; maximum?: number; }; };

export default function WiredScoreSection({ options }: WiredScoreSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const score = customData.common?.score?.score ?? (options?.action ? 0 : 1);
    const scoreAction = customData.common?.score?.action ?? "add";
    const setScore = (value: number) => updateCommonData("score", (current) => ({ ...current, score: value }));
    const setScoreAction = (value: string) => updateCommonData("score", (current) => ({ ...current, action: value }));
    const scoreOptions = options;

    if(!scoreOptions) return null;

    return (
        <>
            <WiredSection>
                {(scoreOptions.action) ? (
                    <FlexLayout direction="row" align="center">
                        <b>{getTranslation("creator.set_points")}</b>
                        <WiredInput value={score.toString()} onChange={(value) => setScore(parseInt(value))} style={{ width: 40 }}/>
                    </FlexLayout>
                ) : (
                    <b>{getTranslation("creator.team_has_to_score", { score })}</b>
                )}
                <WiredSlider value={score} onChange={setScore} min={scoreOptions.minimum ?? (scoreOptions.action ? 0 : 1)} max={scoreOptions.maximum ?? 1000}/>
            </WiredSection>
            {(scoreOptions.action) && (
                <>
                    <WiredDivider/>
                    <WiredSection>
                        <b>{getTranslation("creator.type_of_effect")}</b>
                        <WiredRadio value={scoreAction} onChange={setScoreAction} items={[
                            { value: "add", label: getTranslation("creator.add_points") },
                            { value: "remove", label: getTranslation("creator.remove_points") }
                        ]}/>
                    </WiredSection>
                </>
            )}
            <WiredDivider/>
        </>
    );
}
