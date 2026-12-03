import { useUser } from "../../Hooks/useUser";
import DialogButton from "../../Common/Dialog/Components/Button/DialogButton";
import FigureImage from "@UserInterface/Common/Figure/FigureImage";
import { useTranslation } from "react-i18next";
import { usePermissionAction } from "@UserInterface/Hooks/usePermissionAction";
import { useDialogs } from "@UserInterface/Hooks/useDialogs";
import { HotelReceptionLayoutData } from "@pixel63/events";

export type ReceptionProps = {
    layout?: HotelReceptionLayoutData;
}

export default function Reception({ layout }: ReceptionProps) {
    const user = useUser();
    const dialogs = useDialogs();
    const [getTranslation] = useTranslation("reception");
    
    const hasEditReceptionPermissions = usePermissionAction("hotel:edit_reception");
    const gradientImage = layout?.gradientImage ?? "background_gradient_xmas26.png";
    const logoImage = layout?.logoImage ?? "reception_logo_drape.png";
    const leftImage = layout?.leftImage ?? "background_left_xmas26.png";
    const rightImage = layout?.rightImage;

    return (
        <div style={{
            position: "absolute",

            left: 0,

            bottom: 48,

            width: "100%",
            height: "100%",

            background: `url("/assets/reception/backgrounds/gradient/${encodeURIComponent(gradientImage)}")`,
            backgroundSize: "contain"
        }}>
            <div style={{
                position: "absolute",
                left: 100,
                top: 48
            }}>
                <img src={`/assets/reception/backgrounds/logo/${encodeURIComponent(logoImage)}`}/>
            </div>

            <div style={{
                position: "absolute",

                left: 300,
                top: 80,
                right: 300,

                maxWidth: 540 * 2,

                pointerEvents: "auto"
            }}>
                {(hasEditReceptionPermissions) && (
                    <div style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end"
                    }}>
                        <div className="sprite_dialog_dialog_edit" style={{
                            cursor: "pointer"
                        }} onClick={() => dialogs.openUniqueDialog("hotel-reception-settings")}/>
                    </div>
                )}

                <div style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 10,
                }}>
                    <div style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",

                        width: 140,
                        height: 140
                    }}>
                        <img src="/assets/reception/promos/discord.png"/>
                    </div>

                    <div style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 10,
                        maxWidth: 400
                    }}>
                        <div style={{
                            fontFamily: "Ubuntu Medium",
                            fontSize: 16
                        }}>
                            {getTranslation("discord.title")}
                        </div>

                        <p>
                            {getTranslation("discord.description")}
                        </p>

                        <div style={{
                            display: "flex",
                            justifyContent: "flex-end"
                        }}>
                            <DialogButton onClick={() => window.open("/discord", "_blank")?.focus()}>{getTranslation("discord.join")}</DialogButton>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{
                position: "absolute",

                left: 0,
                bottom: 0
            }}>
                <img src={`/assets/reception/backgrounds/left/${encodeURIComponent(leftImage)}`}/>

                {(user.figureConfiguration) && (
                    <div style={{
                        position: "absolute",
                        left: 32,
                        bottom: -32
                    }}>
                        <FigureImage figureConfiguration={user.figureConfiguration} direction={2} cropped={false}/>
                    </div>
                )}
            </div>
            
            <div style={{
                position: "absolute",

                right: 0,
                bottom: 0
            }}>
                <img src={rightImage
                    ? `/assets/reception/backgrounds/right/${encodeURIComponent(rightImage)}`
                    : "/assets/reception/right/xmas15_background_hotel_right.png"}/>
            </div>
        </div>
    );
}
