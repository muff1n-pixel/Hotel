import { useTranslation } from "react-i18next";
import { RoomFurnitureLogicDialogProps } from "../RoomFurnitureLogicDialog";
import { useRoomInstance } from "@UserInterface/Hooks/useRoomInstance";
import { useCallback, useState } from "react";
import WiredDialog from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDialog";
import WiredFurniture from "@UserInterface/Common/Dialog/Layouts/Wired/WiredFurniture";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import WiredSlider from "@UserInterface/Common/Dialog/Layouts/Wired/Slider/WiredSlider";
import WiredButton from "@UserInterface/Common/Dialog/Layouts/Wired/WiredButton";
import { UpdateRoomFurnitureData } from "@pixel63/events";
import WiredFurniturePicker from "@UserInterface/Common/Dialog/Layouts/Wired/WiredFurniturePicker";
import WiredFurnitureSource from "@UserInterface/Common/Dialog/Layouts/Wired/WiredFurnitureSource";

export type WiredConfigurationDialogProps = RoomFurnitureLogicDialogProps & {
    options: {
        time?: {
            milliseconds?: {
                minimum?: number;
                maximum?: number;
                step?: number;
            };

            seconds?: {
                minimum?: number;
                maximum?: number;
            }

            atSeconds?: {
                minimum?: number;
                maximum?: number;
            }
        };

        clock?: {

        };

        furnitureSelection?: {
            maxFurniture?: number;
        };
    };
};

export default function WiredConfigurationDialog({ data, options, onClose }: WiredConfigurationDialogProps) {
    const [getTranslation] = useTranslation("wired");
    const room = useRoomInstance();

    const [timeSeconds, setTimeSeconds] = useState(data.data.data?.common?.time?.seconds ?? (options.time?.seconds ? 5 : 0.5));
    const [timeAtSeconds, setTimeAtSeconds] = useState(data.data.data?.common?.time?.atSeconds ?? 1);

    const [clockMinute, setClockMinute] = useState(data.data.data?.common?.clock?.minute ?? 0);
    const [clockSecond, setClockSecond] = useState(data.data.data?.common?.clock?.second ?? 0);

    const [selectionFurnitureIds, setSelectionFurnitureIds] = useState(data.data.data?.common?.furnitureSelection?.furnitureIds ?? []);
    const [selectionFurnitureSource, setSelectionFurnitureSource] = useState(data.data.data?.common?.furnitureSelection?.furnitureSource ?? "list");

    const handleApply = useCallback(() => {
        room?.websocket.sendProtobuff(UpdateRoomFurnitureData, UpdateRoomFurnitureData.create({
            id: data.data.id,
            data: {
                common: {
                    ...(options.time && {
                        time: {
                            ...((options.time.seconds || options.time.milliseconds) && {
                                seconds: timeSeconds
                            }),
                            ...(options.time.atSeconds && {
                                atSeconds: timeAtSeconds
                            })
                        }
                    }),
                    ...(options.clock && {
                        clock: {
                            minute: clockMinute,
                            second: clockSecond
                        }
                    }),
                    ...(options.furnitureSelection && {
                        furnitureSelection: {
                            furnitureIds: selectionFurnitureIds,
                            furnitureSource: selectionFurnitureSource
                        }
                    })
                }
            }
        }));

        onClose();
    }, [timeSeconds, clockMinute, clockSecond, selectionFurnitureIds, selectionFurnitureSource, data, onClose, room]);

    return (
        <WiredDialog onClose={onClose}>
            <WiredFurniture furniture={data.furnitureData}/>

            <WiredDivider/>

            {(options.clock !== undefined) && (
                <>
                    <WiredSection>
                        <b>{clockMinute} {((clockMinute === 1)?("minute"):("minutes"))} elapsed</b>
                        
                        <WiredSlider value={clockMinute} onChange={setClockMinute} min={0} max={59} />
                    </WiredSection>

                    <WiredDivider/>

                    <WiredSection>
                        <b>{clockSecond} {((clockSecond === 1)?("second"):("seconds"))} elapsed</b>

                        <WiredSlider value={clockSecond} onChange={setClockSecond} min={0} max={59} />
                    </WiredSection>

                    <WiredDivider/>
                </>
            )}

            {(options.time?.seconds) && (
                <>
                    <WiredSection>
                        <b>{getTranslation("creator.set_the_time", { count: timeSeconds })}</b>

                        <WiredSlider value={timeSeconds} onChange={setTimeSeconds} min={options.time?.seconds?.minimum ?? 0.5} max={options.time?.seconds?.maximum ?? 60}/>
                    </WiredSection>
                    
                    <WiredDivider/>
                </>
            )}

            {(options.time?.milliseconds) && (
                <>
                    <WiredSection>
                        <b>{getTranslation("creator.set_the_time_milliseconds", { count: Math.round(timeSeconds * 1000 * 10) / 10 })}</b>

                        <WiredSlider value={timeSeconds * 1000} onChange={(value) => setTimeSeconds(value / 1000)} min={options.time.milliseconds.minimum ?? 100} max={options.time.milliseconds.maximum ?? 1000} step={options.time.milliseconds.step ?? 100}/>

                        <div style={{ fontSize: 11 }}><i>{getTranslation("creator.limited_intervals")}</i></div>
                    </WiredSection>
                    
                    <WiredDivider/>
                </>
            )}

            {(options.time?.atSeconds) && (
                <>
                    <WiredSection>
                        <b>{getTranslation("creator.set_time", { count: timeAtSeconds })}</b>
        
                        <WiredSlider value={timeAtSeconds} onChange={setTimeAtSeconds} min={options.time.atSeconds.minimum ?? 1} max={options.time.atSeconds.minimum ?? 600} />
                    </WiredSection>
                    <WiredDivider/>
                </>
            )}

            {(options.furnitureSelection) && (
                <>
                    <WiredFurniturePicker value={selectionFurnitureIds} onChange={setSelectionFurnitureIds} maxFurniture={options.furnitureSelection?.maxFurniture ?? 20}/>

                    <WiredDivider/>

                    <WiredFurnitureSource value={selectionFurnitureSource} onChange={setSelectionFurnitureSource} furnitureIds={selectionFurnitureIds} maxFurniture={options.furnitureSelection?.maxFurniture ?? 20}/>

                    <WiredDivider/>
                </>
            )}

            <WiredSection style={{ flexDirection: "row" }}>
                <WiredButton onClick={handleApply}>{getTranslation("creator.apply")}</WiredButton>
                <WiredButton onClick={onClose}>{getTranslation("creator.cancel")}</WiredButton>
            </WiredSection>
        </WiredDialog>
    );
}
