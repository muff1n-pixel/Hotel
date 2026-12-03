import { useUser } from "../../Hooks/useUser";
import DialogButton from "../../Common/Dialog/Components/Button/DialogButton";
import FigureImage from "@UserInterface/Common/Figure/FigureImage";
import { useTranslation } from "react-i18next";

export default function Reception() {
    const user = useUser();
    const [getTranslation] = useTranslation("reception");

    return (
        <div style={{
            position: "absolute",

            left: 0,

            bottom: 47,

            width: "100%",
            height: "100%",

            background: "url(/assets/reception/background_gradient_xmas26.png)",
            backgroundSize: "contain"
        }}>
            <div style={{
                position: "absolute",
                left: 100,
                top: 47
            }}>
                <img src="/assets/reception/reception_logo_drape.png"/>
            </div>

            <div style={{
                position: "absolute",

                left: 300,
                top: 80
            }}>
                <div style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 10,
                    pointerEvents: "auto"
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
                <img src="/assets/reception/background_left_xmas26.png"/>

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
                <img src="/assets/reception/xmas15_background_hotel_right.png"/>
            </div>
        </div>
    );
}
