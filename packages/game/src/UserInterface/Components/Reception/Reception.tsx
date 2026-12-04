import { useUser } from "../../Hooks/useUser";
import FigureImage from "@UserInterface/Common/Figure/FigureImage";
import { usePermissionAction } from "@UserInterface/Hooks/usePermissionAction";
import { useDialogs } from "@UserInterface/Hooks/useDialogs";
import { HotelReceptionData } from "@pixel63/events";
import DialogLink from "@UserInterface/Common/Dialog/Components/Link/DialogLink";

export type ReceptionProps = {
    data: HotelReceptionData;
}

export default function Reception({ data }: ReceptionProps) {
    const user = useUser();
    const dialogs = useDialogs();
    
    const hasEditReceptionPermissions = usePermissionAction("hotel:edit_reception");
    const gradientImage = data.layout?.gradientImage ?? "background_gradient_xmas26.png";
    const logoImage = data.layout?.logoImage ?? "reception_logo_drape.png";
    const leftImage = data.layout?.leftImage ?? "background_left_xmas26.png";
    const rightImage = data.layout?.rightImage;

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

                maxWidth: 490 * 2,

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
                    flexWrap: "wrap",
                    gap: 50
                }}>
                    {data.promotions.map((promotion) => (
                        <div key={promotion.id} style={{
                            flex: "1 1 460px",
                            maxWidth: 460,
                            minWidth: 0,
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 10
                        }}>
                            {(promotion.image) && (
                                <div style={{
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    flex: "0 0 180px",
                                    width: 180,
                                    height: 180,
                                    overflow: "hidden"
                                }}>
                                    <img
                                        src={`/assets/reception/promos/${encodeURIComponent(promotion.image)}`}
                                        alt={promotion.title}
                                        style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}/>
                                </div>
                            )}

                            <div style={{
                                flex: 1,
                                maxWidth: 280,
                                minWidth: 0,
                                display: "flex",
                                flexDirection: "column",
                                gap: 10
                            }}>
                                <div style={{
                                    fontFamily: "Ubuntu Medium",
                                    fontSize: 16
                                }}>
                                    {promotion.title}
                                </div>

                                <p>{promotion.description}</p>

                                <div style={{
                                    fontSize: 12
                                }}>
                                    <DialogLink onClick={() => window.open(promotion.url, "_blank", "noopener,noreferrer")}>
                                        {promotion.buttonText}
                                    </DialogLink>
                                </div>
                            </div>
                        </div>
                    ))}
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
