import { useTranslation } from "react-i18next";
import WiredSection from "./WiredSection";

export type WiredUserSourceProps = {
    value: string;
    onChange: (value: string) => void;
};

export default function WiredUserSource({ value, onChange }: WiredUserSourceProps) {
    const [getTranslation] = useTranslation("wired");
    return (
        <WiredSection style={{
            background: "rgba(0, 0, 0, .15)",

            marginTop: -5,
            marginBottom: -5,

            paddingTop: 10,
            paddingBottom: 10
        }}>
            <b>{getTranslation("creator.select_user_source")}</b>

            <div style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",

                padding: 5
            }}>
                <div className="sprite_dialog_wired_arrow-right" style={{
                    transform: "rotateZ(180deg)",
                    cursor: "pointer"
                }} onClick={() => onChange((value === "triggerer")?("signal"):((value === "signal")?("selector"):("triggerer")))}/>

                <div>
                    {(value === "triggerer")?(
                        getTranslation("creator.use_user_from_trigger")
                    ):(
                        (value === "signal")?(
                            getTranslation("creator.use_user_from_signal")
                        ):(
                            getTranslation("creator.use_user_from_selector")
                        )
                    )}
                </div>

                <div className="sprite_dialog_wired_arrow-right" style={{
                    cursor: "pointer"
                }} onClick={() => onChange((value === "triggerer")?("selector"):((value === "selector")?("signal"):("triggerer")))}/>
            </div>
        </WiredSection>
    );
}
