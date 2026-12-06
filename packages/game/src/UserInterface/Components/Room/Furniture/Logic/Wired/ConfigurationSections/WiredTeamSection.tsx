import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredRadio from "@UserInterface/Common/Dialog/Layouts/Wired/WiredRadio";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredTeamSectionProps = { options?: { game?: boolean; allowAny?: boolean; }; };

export default function WiredTeamSection({ options }: WiredTeamSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const team = customData.common?.team?.team ?? (options?.allowAny === false ? "red" : "any");
    const game = customData.common?.team?.game ?? "wired";
    const setTeam = (value: string) => updateCommonData("team", (current) => ({ ...current, team: value }));
    const setGame = (value: string) => updateCommonData("team", (current) => ({ ...current, game: value }));
    const teamOptions = options;

    if(!teamOptions) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.pick_team")}</b>
                {(teamOptions.allowAny !== false) && (
                    <WiredRadio value={team} onChange={setTeam} items={[
                        { value: "any", label: getTranslation("creator.any_team") }
                    ]}/>
                )}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 5 }}>
                    <WiredRadio value={team} onChange={setTeam} items={[
                        { value: "red", label: getTranslation("creator.team.red") },
                        { value: "green", label: getTranslation("creator.team.green") },
                        { value: "blue", label: getTranslation("creator.team.blue") },
                        { value: "yellow", label: getTranslation("creator.team.yellow") }
                    ]}/>
                </div>
            </WiredSection>
            {(teamOptions.game) && (
                <>
                    <WiredDivider/>
                    <WiredSection>
                        <b>{getTranslation("creator.choose_game")}</b>
                        <WiredRadio value={game} onChange={setGame} items={[
                            { value: "wired", label: getTranslation("creator.games.wired") },
                            { value: "battle_banzai", label: getTranslation("creator.games.battle_banzai") },
                            { value: "freeze", label: getTranslation("creator.games.freeze") }
                        ]}/>
                    </WiredSection>
                </>
            )}
            <WiredDivider/>
        </>
    );
}
