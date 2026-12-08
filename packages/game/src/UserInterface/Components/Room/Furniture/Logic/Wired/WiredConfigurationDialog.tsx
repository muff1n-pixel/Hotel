import { useTranslation } from "react-i18next";
import { RoomFurnitureLogicDialogProps } from "../RoomFurnitureLogicDialog";
import { useRoomInstance } from "@UserInterface/Hooks/useRoomInstance";
import { useCallback, useState } from "react";
import WiredDialog from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDialog";
import WiredFurniture from "@UserInterface/Common/Dialog/Layouts/Wired/WiredFurniture";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import WiredButton from "@UserInterface/Common/Dialog/Layouts/Wired/WiredButton";
import { UpdateRoomFurnitureData, UserFurnitureCustomData } from "@pixel63/events";
import { RoomClickFurnitureConfiguration, RoomClickUserConfiguration } from "@pixel63/events/build/Client/Room/Configuration/RoomClickConfigurationData";
import { useUser } from "@UserInterface/Hooks/useUser";
import { useEffect } from "react";
import { WiredConfigurationDialogContext, type WiredCommonData, type WiredConfigurationDialogContextValue } from "./WiredConfigurationDialogContext";
import WiredAltitudeSection, { type WiredAltitudeSectionProps } from "./ConfigurationSections/WiredAltitudeSection";
import WiredBotSection, { type WiredBotSectionProps } from "./ConfigurationSections/WiredBotSection";
import WiredClickConfigurationSection, { type WiredClickConfigurationSectionProps } from "./ConfigurationSections/WiredClickConfigurationSection";
import WiredClockSection, { type WiredClockSectionProps } from "./ConfigurationSections/WiredClockSection";
import WiredConditionFurnitureInsideSection, { type WiredConditionFurnitureInsideSectionProps } from "./ConfigurationSections/WiredConditionFurnitureInsideSection";
import WiredDelaySection, { type WiredDelaySectionProps } from "./ConfigurationSections/WiredDelaySection";
import WiredDirectionSection, { type WiredDirectionSectionProps } from "./ConfigurationSections/WiredDirectionSection";
import WiredFigureConfigurationSection, { type WiredFigureConfigurationSectionProps } from "./ConfigurationSections/WiredFigureConfigurationSection";
import WiredFreezeSection, { type WiredFreezeSectionProps } from "./ConfigurationSections/WiredFreezeSection";
import WiredFurnitureSelectionSection, { type WiredFurnitureSelectionSectionProps } from "./ConfigurationSections/WiredFurnitureSelectionSection";
import WiredFurnitureStateSection, { type WiredFurnitureStateSectionProps } from "./ConfigurationSections/WiredFurnitureStateSection";
import WiredHanditemSection, { type WiredHanditemSectionProps } from "./ConfigurationSections/WiredHanditemSection";
import WiredLogSection, { type WiredLogSectionProps } from "./ConfigurationSections/WiredLogSection";
import WiredMovementSection, { type WiredMovementSectionProps } from "./ConfigurationSections/WiredMovementSection";
import WiredScoreSection, { type WiredScoreSectionProps } from "./ConfigurationSections/WiredScoreSection";
import WiredTeamSection, { type WiredTeamSectionProps } from "./ConfigurationSections/WiredTeamSection";
import WiredTimeSection, { type WiredTimeSectionProps } from "./ConfigurationSections/WiredTimeSection";
import WiredToggleSection, { type WiredToggleSectionProps } from "./ConfigurationSections/WiredToggleSection";
import WiredTriggerFilterSection, { type WiredTriggerFilterSectionProps } from "./ConfigurationSections/WiredTriggerFilterSection";
import WiredTriggerStateSection, { type WiredTriggerStateSectionProps } from "./ConfigurationSections/WiredTriggerStateSection";
import WiredUserMessageOptionSection, { type WiredUserMessageOptionSectionProps } from "./ConfigurationSections/WiredUserMessageOptionSection";
import WiredUserSpecifierSection, { type WiredUserSpecifierSectionProps } from "./ConfigurationSections/WiredUserSpecifierSection";
import WiredTriggererSection, { WiredTriggererSectionProps } from "./ConfigurationSections/WiredTriggererSection";
import WiredDirectionsSection, { WiredDirectionsSectionProps } from "./ConfigurationSections/WiredDirectionsSection";
import WiredUserTriggererSection, { WiredUserTriggererSectionProps } from "./ConfigurationSections/WiredUserTriggererSection";

export type WiredConfigurationDialogProps = RoomFurnitureLogicDialogProps & {
    options: {
        userMessage?: WiredUserMessageOptionSectionProps["options"];
        team?: WiredTeamSectionProps["options"];
        score?: WiredScoreSectionProps["options"];
        delay?: WiredDelaySectionProps["options"];
        bot?: WiredBotSectionProps["options"];
        furnitureState?: WiredFurnitureStateSectionProps["options"];
        movement?: WiredMovementSectionProps["options"];
        direction?: WiredDirectionSectionProps["options"];
        directions?: WiredDirectionsSectionProps["options"];
        altitude?: WiredAltitudeSectionProps["options"];
        toggle?: WiredToggleSectionProps["options"];
        freeze?: WiredFreezeSectionProps["options"];
        handitem?: WiredHanditemSectionProps["options"];
        log?: WiredLogSectionProps["options"];
        clickConfiguration?: WiredClickConfigurationSectionProps["options"];
        triggerer?: WiredTriggererSectionProps["options"];
        triggerFilter?: WiredTriggerFilterSectionProps["options"];
        triggerState?: WiredTriggerStateSectionProps["options"];
        userSpecifier?: WiredUserSpecifierSectionProps["options"];
        figureConfiguration?: WiredFigureConfigurationSectionProps["options"];
        furnitureInside?: WiredConditionFurnitureInsideSectionProps["options"];
        time?: WiredTimeSectionProps["options"];
        clock?: WiredClockSectionProps["options"];
        furnitureSelection?: WiredFurnitureSelectionSectionProps["options"];
        userTriggerer?: WiredUserTriggererSectionProps["options"];
    };
};

export default function WiredConfigurationDialog({ data, options, onClose }: WiredConfigurationDialogProps) {
    const [getTranslation] = useTranslation("wired");
    const [getCarryItemTranslation] = useTranslation("carryitems");
    const room = useRoomInstance();
    const user = useUser();

    const [customData, setCustomData] = useState(() => {
        const existing = UserFurnitureCustomData.create(data.data.data ?? {});
        const common = existing.common;
        const defaultUserMessage = options.userMessage && (Object.keys(options.userMessage).length === 0);

        return UserFurnitureCustomData.create({
            ...existing,
            common: {
                ...common,
                ...(options.delay && {
                    delay: {
                        ...common?.delay,
                        delayInSeconds: common?.delay?.delayInSeconds ?? 0
                    }
                }),
                ...(options.team && {
                    team: {
                        ...common?.team,
                        team: common?.team?.team ?? (options.team.allowAny === false ? "red" : "any"),
                        ...(options.team.game && {
                            game: common?.team?.game ?? "wired"
                        })
                    }
                }),
                ...(options.score && {
                    score: {
                        ...common?.score,
                        score: common?.score?.score ?? (options.score.action ? 0 : 1),
                        ...(options.score.action && {
                            action: common?.score?.action ?? "add"
                        })
                    }
                }),
                ...(options.userMessage && {
                    userMessage: {
                        ...common?.userMessage,
                        ...((options.userMessage.type || defaultUserMessage) && {
                            type: common?.userMessage?.type ?? "match"
                        }),
                        ...((options.userMessage.message || defaultUserMessage) && {
                            message: common?.userMessage?.message ?? ""
                        }),
                        ...((options.userMessage.hideMessage || defaultUserMessage) && {
                            hideMessage: common?.userMessage?.hideMessage ?? true
                        }),
                        ...((options.userMessage.onlyRoomOwner || defaultUserMessage) && {
                            onlyRoomOwner: common?.userMessage?.onlyRoomOwner ?? false
                        }),
                        ...(options.userMessage.shout && {
                            shout: common?.userMessage?.shout ?? false
                        }),
                        ...(options.userMessage.whisper && {
                            whisper: common?.userMessage?.whisper ?? false
                        })
                    }
                }),
                ...(options.time && {
                    time: {
                        ...common?.time,
                        ...((options.time.seconds || options.time.milliseconds) && {
                            seconds: common?.time?.seconds ?? (options.time.seconds ? 5 : 0.5)
                        }),
                        ...(options.time.atSeconds && {
                            atSeconds: common?.time?.atSeconds ?? 1
                        })
                    }
                }),
                ...(options.clock && {
                    clock: {
                        ...common?.clock,
                        ...(options.clock.action && {
                            action: common?.clock?.action ?? "increase"
                        }),
                        ...(options.clock.minutes && {
                            minutes: common?.clock?.minutes ?? 0
                        }),
                        ...(options.clock.seconds && {
                            seconds: common?.clock?.seconds ?? 0
                        }),
                        ...(!options.clock.action && !options.clock.minutes && !options.clock.seconds && {
                            minute: common?.clock?.minute ?? 0,
                            second: common?.clock?.second ?? 0
                        })
                    }
                }),
                ...(options.furnitureSelection && {
                    furnitureSelection: {
                        ...common?.furnitureSelection,
                        furnitureIds: common?.furnitureSelection?.furnitureIds ?? [],
                        ...(options.furnitureSelection.source !== false && {
                            furnitureSource: common?.furnitureSelection?.furnitureSource ?? "list"
                        }),
                        ...(options.furnitureSelection.targetFurniture && {
                            targetFurnitureIds: common?.furnitureSelection?.targetFurnitureIds ?? []
                        })
                    }
                }),
                ...(options.furnitureState && {
                    furnitureState: {
                        ...common?.furnitureState,
                        matchState: common?.furnitureState?.matchState ?? false,
                        matchDirection: common?.furnitureState?.matchDirection ?? false,
                        matchPosition: common?.furnitureState?.matchPosition ?? false,
                        matchAltitude: common?.furnitureState?.matchAltitude ?? false,
                        furniture: common?.furnitureState?.furniture ?? []
                    }
                }),
                ...(options.bot && {
                    bot: {
                        ...common?.bot,
                        ...(options.bot.name && {
                            botName: common?.bot?.botName ?? ""
                        }),
                        ...(options.bot.stopFollowing && {
                            stopFollowing: common?.bot?.stopFollowing ?? false
                        }),
                        ...(options.bot.giveHanditemUsingBot && {
                            giveHanditemUsingBot: common?.bot?.giveHanditemUsingBot ?? false
                        })
                    }
                }),
                ...(options.figureConfiguration && {
                    figureConfiguration: common?.figureConfiguration ?? user.figureConfiguration
                }),
                ...(options.movement && {
                    movement: {
                        ...common?.movement,
                        ...((options.movement.furniture || options.movement.user) && {
                            movement: common?.movement?.movement ?? "none",
                            rotation: common?.movement?.rotation ?? "none"
                        })
                    }
                }),
                ...(options.direction && {
                    direction: {
                        ...common?.direction,
                        startDirection: common?.direction?.startDirection ?? 0,
                        blockedDirectionAction: common?.direction?.blockedDirectionAction ?? "wait",
                        blockCollidingWithUsers: common?.direction?.blockCollidingWithUsers ?? true
                    }
                }),
                ...(options.directions && {
                    directions: {
                        ...common?.directions,
                        directions: common?.directions?.directions ?? [],
                    }
                }),
                ...(options.altitude && {
                    altitude: {
                        ...common?.altitude,
                        action: common?.altitude?.action ?? "increase",
                        depth: common?.altitude?.depth ?? 0
                    }
                }),
                ...(options.toggle && {
                    toggle: {
                        ...common?.toggle,
                        toggleType: common?.toggle?.toggleType ?? "next"
                    }
                }),
                ...(options.freeze && {
                    freeze: {
                        ...common?.freeze,
                        effect: common?.freeze?.effect ?? "frozen",
                        unfreezeWhenTeleporting: common?.freeze?.unfreezeWhenTeleporting ?? true
                    }
                }),
                ...(options.handitem && {
                    handitem: {
                        ...common?.handitem,
                        handitem: common?.handitem?.handitem ?? 0
                    }
                }),
                ...(options.log && {
                    log: {
                        ...common?.log,
                        level: common?.log?.level ?? "INFO"
                    }
                }),
                ...(options.clickConfiguration && {
                    clickConfiguration: {
                        ...common?.clickConfiguration,
                        userBehaviour: common?.clickConfiguration?.userBehaviour ?? RoomClickUserConfiguration.DEFAULT_USER_CLICK_BEHAVIOUR,
                        furnitureBehaviour: common?.clickConfiguration?.furnitureBehaviour ?? RoomClickFurnitureConfiguration.DEFAULT_FURNITURE_CLICK_BEHAVIOUR
                    }
                }),
                ...(options.triggerFilter && {
                    triggerFilter: {
                        ...common?.triggerFilter,
                        action: common?.triggerFilter?.action ?? "Wave",
                        filter: common?.triggerFilter?.filter ?? false,
                        filterId: common?.triggerFilter?.filterId ?? 1
                    }
                }),
                ...(options.triggerState && {
                    triggerState: {
                        ...common?.triggerState,
                        trigger: common?.triggerState?.trigger ?? "all"
                    }
                }),
                ...(options.userSpecifier && {
                    userSpecifier: {
                        ...common?.userSpecifier,
                        match: common?.userSpecifier?.match ?? "all",
                        matchUser: common?.userSpecifier?.matchUser ?? ""
                    }
                }),
                ...(options.furnitureInside && {
                    furnitureInside: {
                        ...common?.furnitureInside,
                        requireAllFurni: common?.furnitureInside?.requireAllFurni ?? false
                    }
                }),
                ...(options.triggerer && {
                    triggerer: {
                        ...common?.triggerer,
                        type: common?.triggerer?.type ?? "user",
                        anyActor: common?.triggerer?.anyActor ?? true,
                        actorName: common?.triggerer?.actorName ?? undefined
                    }
                }),
                ...(options.userTriggerer && {
                    userTriggerer: {
                        ...common?.userTriggerer,
                        allOfTheUsers: common?.userTriggerer?.allOfTheUsers ?? true,
                        usersSource: common?.userTriggerer?.usersSource ?? "triggerer"
                    }
                })
            }
        });
    });

    const updateCommonData = useCallback(<K extends keyof WiredCommonData>(
        key: K,
        update: (current: WiredCommonData[K] | undefined) => Partial<WiredCommonData[K]>
    ) => {
        setCustomData((current) => {
            const commonData = current.common?.[key];

            return UserFurnitureCustomData.create({
                ...current,
                common: {
                    ...current.common,
                    [key]: Object.assign({}, commonData, update(commonData))
                }
            });
        });
    }, []);

    const updateCustomData = useCallback((update: (current: UserFurnitureCustomData) => UserFurnitureCustomData) => {
        setCustomData((current) => UserFurnitureCustomData.create(update(current)));
    }, []);

    useEffect(() => {
        if(options.figureConfiguration && !data.data.data?.common?.figureConfiguration) {
            updateCommonData("figureConfiguration", () => user.figureConfiguration);
        }
    }, [data.data.data?.common?.figureConfiguration, options.figureConfiguration, user.figureConfiguration, updateCommonData]);

    const handleApply = useCallback(() => {
        room?.websocket.sendProtobuff(UpdateRoomFurnitureData, UpdateRoomFurnitureData.create({
            id: data.data.id,
            data: customData
        }));

        onClose();
    }, [customData, data, onClose, room]);

    const dialogContextValue: WiredConfigurationDialogContextValue = {
        customData,
        updateCommonData,
        updateCustomData,
        getTranslation,
        getCarryItemTranslation,
        furnitureType: data.furnitureData.type
    };

    return (
        <WiredConfigurationDialogContext.Provider value={dialogContextValue}>
            <WiredDialog onClose={onClose}>
                <WiredFurniture furniture={data.furnitureData}/>

                <WiredDivider/>

                <WiredDelaySection options={options.delay}/>
                
                <WiredUserSpecifierSection options={options.userSpecifier}/>

                <WiredTriggererSection options={options.triggerer}/>

                <WiredTriggerStateSection options={options.triggerState}/>

                <WiredTriggerFilterSection options={options.triggerFilter}/>

                <WiredBotSection options={options.bot}/>

                <WiredFigureConfigurationSection options={options.figureConfiguration}/>

                <WiredFurnitureStateSection options={options.furnitureState}/>

                <WiredMovementSection options={options.movement}/>

                <WiredDirectionSection options={options.direction}/>
                
                <WiredDirectionsSection options={options.directions}/>

                <WiredAltitudeSection options={options.altitude}/>

                <WiredToggleSection options={options.toggle}/>

                <WiredFreezeSection options={options.freeze}/>

                <WiredHanditemSection options={options.handitem}/>

                <WiredLogSection options={options.log}/>

                <WiredClickConfigurationSection options={options.clickConfiguration}/>

                <WiredConditionFurnitureInsideSection options={options.furnitureInside}/>

                <WiredTeamSection options={options.team}/>

                <WiredScoreSection options={options.score}/>

                <WiredUserMessageOptionSection options={options.userMessage}/>

                <WiredClockSection options={options.clock}/>

                <WiredTimeSection options={options.time}/>

                <WiredUserTriggererSection options={options.userTriggerer}/>

                <WiredFurnitureSelectionSection options={options.furnitureSelection}/>

                <WiredSection style={{ flexDirection: "row" }}>
                    <WiredButton onClick={handleApply}>{getTranslation("creator.apply")}</WiredButton>
                    <WiredButton onClick={onClose}>{getTranslation("creator.cancel")}</WiredButton>
                </WiredSection>
            </WiredDialog>
        </WiredConfigurationDialogContext.Provider>
    );
}
