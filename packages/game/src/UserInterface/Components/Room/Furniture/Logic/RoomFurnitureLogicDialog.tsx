import RoomFurnitureBackgroundDialog from "./Background/RoomFurnitureBackgroundDialog";
import RoomFurnitureDimmerDialog from "./Dimmer/RoomFurnitureDimmerDialog";
import RoomFurnitureStickiesDialog from "./Stickies/RoomFurnitureStickiesDialog";
import RoomFurnitureBackgroundTonerDialog from "./Toner/RoomFurnitureBackgroundTonerDialog";
import RoomFurnitureTrophyDialog from "./Trophy/RoomFurnitureTrophyDialog";
import WiredActionShowMessageDialog from "./Wired/Action/WiredActionShowMessageDialog";
import WiredActionTeleportToFurnitureDialog from "./Wired/Action/WiredActionTeleportToFurnitureDialog";
import WiredTriggerSaysSomethingDialog from "./Wired/Trigger/WiredTriggerSaysSomethingDialog";
import WiredUserSpecifierDialog from "./Wired/WiredUserSpecifierDialog";
import WiredTriggerStuffStateDialog from "./Wired/Trigger/WiredTriggerStuffStateDialog";
import WiredTriggerUserClicksOnTileDialog from "./Wired/Trigger/WiredTriggerUserClicksOnTileDialog";
import WiredTriggerPeriodicallyDialog from "./Wired/Trigger/WiredTriggerPeriodicallyDialog";
import WiredTriggerPeriodicallyShortDialog from "./Wired/Trigger/WiredTriggerPeriodicallyShortDialog";
import WiredTriggerPeriodicallyLongDialog from "./Wired/Trigger/WiredTriggerPeriodicallyLongDialog";
import WiredTriggerUserPerformsActionDialog from "./Wired/Trigger/WiredTriggerUserPerformsActionDialog";
import WiredSignalDialog from "./Wired/WiredSignalDialog";
import WiredFurnitureSelectionDialog from "./Wired/WiredFurnitureSelectionDialog";
import WiredDialog from "../../../../Common/Dialog/Layouts/Wired/WiredDialog";
import WiredFurniture from "../../../../Common/Dialog/Layouts/Wired/WiredFurniture";
import RoomFurniture from "@Client/Room/Furniture/RoomFurniture";
import RoomFurnitureStackHelperDialog from "@UserInterface/Components/Room/Furniture/Logic/StackHelper/RoomFurnitureStackHelperDialog";
import RoomFurnitureClothingDialog from "@UserInterface/Components/Room/Furniture/Logic/Clothing/RoomFurnitureClothingDialog";
import RoomFurnitureMannequinDialog from "@UserInterface/Components/Room/Furniture/Logic/Mannequin/RoomFurnitureMannequinDialog";
import WiredTriggerClockCounterDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Trigger/WiredTriggerClockCounterDialog";
import WiredTriggerAtGivenTimeDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Trigger/WiredTriggerAtGivenTimeDialog";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import WiredButton from "@UserInterface/Common/Dialog/Layouts/Wired/WiredButton";
import WiredTriggerScoreAchievedDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Trigger/WiredTriggerScoreAchievedDialog";
import WiredActionToggleStateDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionToggleStateDialog";
import WiredActionMoveRotateDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionMoveRotateDialog";
import WiredActionMoveRotateUserDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionMoveRotateUserDialog";
import WiredActionMatchToPositionStateDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionMatchToPositionStateDialog";
import WiredActionToggleRandomStateDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionToggleRandomStateDialog";
import WiredActionCallStacksDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionCallStacksDialog";
import WiredActionControlClockDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionControlClockDialog";
import WiredActionAdjustClockDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionAdjustClockDialog";
import WiredActionSetAltitudeDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionSetAltitudeDialog";
import WiredActionMoveToDirectionDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionMoveToDirectionDialog";
import WiredActionMoveFurniToFurniDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionMoveFurniToFurniDialog";
import WiredActionMoveFurniToUserDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionMoveFurniToUserDialog";
import WiredActionChaseDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionChaseDialog";
import WiredActionFleeDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionFleeDialog";
import WiredActionJoinTeamDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionJoinTeamDialog";
import WiredActionLeaveTeamDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionLeaveTeamDialog";
import WiredActionGiveScoreDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionGiveScoreDialog";
import WiredActionGiveScoreTeamDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionGiveScoreTeamDialog";
import WiredActionFreezeDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionFreezeDialog";
import WiredCommonDelayDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/WiredCommonDelayDialog";
import WiredActionClickConfigurationDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionClickConfigurationDialog";
import WiredActionKickUserDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionKickUserDialog";
import WiredActionGiveHanditemDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionGiveHanditemDialog";
import WiredActionBotMoveToFurniDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionBotMoveToFurniDialog";
import WiredActionBotTeleportToFurniDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionBotTeleportToFurniDialog";
import WiredActionBotTalkDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionBotTalkDialog";
import WiredActionBotTalkToUserDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionBotTalkToUserDialog";
import WiredActionBotFollowUserDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionBotFollowUserDialog";
import WiredActionBotChangeClothesDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionBotChangeClothesDialog";
import WiredConditionMatchToPositionStateDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Conditions/WiredConditionMatchToPositionStateDialog";
import WiredConditionUserOnFurnitureDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Conditions/WiredConditionUserOnFurnitureDialog";
import WiredConditionFurniHasUsersDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Conditions/WiredConditionFurniHasUsersDialog";
import RoomFurnitureExternalImageDialog from "@UserInterface/Components/Room/Furniture/Logic/ExternalImage/RoomFurnitureExternalImageDialog";
import WiredActionLogDialog from "@UserInterface/Components/Room/Furniture/Logic/Wired/Action/WiredActionLogDialog";
import RoomFurnitureGiftDialog from "./Gift/RoomFurnitureGiftDialog";
import { useTranslation } from "react-i18next";
import WiredConditionHasFurnitureDialog from "./Wired/Conditions/WiredConditionHasFurnitureDialog";
import WiredConditionTriggererMatchesDialog from "./Wired/Conditions/WiredConditionTriggererMatchesDialog";
import WiredConditionUserDirectionMatchesDialog from "./Wired/Conditions/WiredConditionUserDirectionMatchesDialog";

export type RoomFurnitureLogicDialogProps = {
    data: RoomFurniture;
    hidden?: boolean;
    onClose: () => void;
}

export type RoomFurnitureLogicDialogData = {
    furniture: RoomFurniture;
};

export default function RoomFurnitureLogicDialog(props: RoomFurnitureLogicDialogProps) {
    const [getTranslation] = useTranslation("wired");

    switch(props.data.furnitureData.interactionType) {
        case "dimmer":
            return (<RoomFurnitureDimmerDialog {...props}/>);
            
        case "ads_bg":
            return (<RoomFurnitureBackgroundDialog {...props}/>);
            
        case "postit":
            return (<RoomFurnitureStickiesDialog {...props}/>);

        case "gift":
            return (<RoomFurnitureGiftDialog {...props}/>);
            
        case "background_toner":
            return (<RoomFurnitureBackgroundTonerDialog {...props}/>);
            
        case "trophy":
            return (<RoomFurnitureTrophyDialog {...props}/>);

        case "stack_helper":
            return (<RoomFurnitureStackHelperDialog {...props}/>);

        case "wf_trg_says_something":
            return (<WiredTriggerSaysSomethingDialog {...props}/>);

        case "clothing":
        case "fx_box":
            return (<RoomFurnitureClothingDialog {...props}/>);
            
        case "mannequin":
            return (<RoomFurnitureMannequinDialog {...props}/>);

        case "external_image":
            return (<RoomFurnitureExternalImageDialog {...props}/>);

        case "wf_trg_enter_room":
        case "wf_trg_leave_room":
        case "wf_trg_click_user":
            return (<WiredUserSpecifierDialog {...props}/>);

        case "wf_trg_walks_on_furni":
        case "wf_trg_walks_off_furni":
        case "wf_trg_state_changed":
        case "wf_trg_click_furni":
            return (<WiredFurnitureSelectionDialog {...props}/>);

        case "wf_trg_stuff_state":
            return (<WiredTriggerStuffStateDialog {...props}/>);

        case "wf_trg_click_tile":
            return (<WiredTriggerUserClicksOnTileDialog {...props}/>);

        case "wf_act_show_message":
            return (<WiredActionShowMessageDialog {...props}/>);

        case "wf_act_teleport_to":
            return (<WiredActionTeleportToFurnitureDialog {...props}/>);

        case "wf_act_toggle_state":
            return (<WiredActionToggleStateDialog {...props}/>);

        case "wf_act_move_rotate":
            return (<WiredActionMoveRotateDialog {...props}/>);

        case "wf_act_toggle_to_rnd":
            return (<WiredActionToggleRandomStateDialog {...props}/>);

        case "wf_act_move_rotate_user":
            return (<WiredActionMoveRotateUserDialog {...props}/>);
        
        case "wf_act_match_to_sshot":
            return (<WiredActionMatchToPositionStateDialog {...props}/>);

        case "wf_act_call_stacks":
            return (<WiredActionCallStacksDialog {...props}/>);

        case "wf_act_control_clock":
            return (<WiredActionControlClockDialog {...props}/>);

        case "wf_act_adjust_clock":
            return (<WiredActionAdjustClockDialog {...props}/>);

        case "wf_act_set_altitude":
            return (<WiredActionSetAltitudeDialog {...props}/>);

        case "wf_act_move_to_dir":
            return (<WiredActionMoveToDirectionDialog {...props}/>);

        case "wf_act_furni_to_furni":
            return (<WiredActionMoveFurniToFurniDialog {...props}/>);

        case "wf_act_furni_to_user":
            return (<WiredActionMoveFurniToUserDialog {...props}/>);

        case "wf_act_chase":
            return (<WiredActionChaseDialog {...props}/>);

        case "wf_act_flee":
            return (<WiredActionFleeDialog {...props}/>);

        case "wf_act_join_team":
            return (<WiredActionJoinTeamDialog {...props}/>);

        case "wf_act_leave_team":
            return (<WiredActionLeaveTeamDialog {...props}/>);

        case "wf_act_give_score":
            return (<WiredActionGiveScoreDialog {...props}/>);

        case "wf_act_give_score_team":
            return (<WiredActionGiveScoreTeamDialog {...props}/>);

        case "wf_act_freeze":
            return (<WiredActionFreezeDialog {...props}/>);

        case "wf_act_unfreeze":
            return (<WiredCommonDelayDialog {...props}/>);

        case "wf_act_click_conf":
            return (<WiredActionClickConfigurationDialog {...props}/>);

        case "wf_act_kick_user":
            return (<WiredActionKickUserDialog {...props}/>);

        case "wf_act_bot_give_handitem":
            return (<WiredActionGiveHanditemDialog {...props}/>);

        case "wf_act_bot_move":
            return (<WiredActionBotMoveToFurniDialog {...props}/>);

        case "wf_act_bot_teleport":
            return (<WiredActionBotTeleportToFurniDialog {...props}/>);

        case "wf_act_bot_talk":
            return (<WiredActionBotTalkDialog {...props}/>);

        case "wf_act_bot_talk_to_avatar":
            return (<WiredActionBotTalkToUserDialog {...props}/>);

        case "wf_act_bot_follow_avatar":
            return (<WiredActionBotFollowUserDialog {...props}/>);

        case "wf_act_bot_clothes":
            return (<WiredActionBotChangeClothesDialog {...props}/>);

        case "wf_act_log":
            return (<WiredActionLogDialog {...props}/>);

        // Wired negative actions
        case "wf_act_neg_log":
            return (<WiredActionLogDialog {...props}/>);

        case "wf_act_neg_call_stacks":
            return (<WiredActionCallStacksDialog {...props}/>);
        
        case "wf_act_neg_send_signal":
            return (<WiredSignalDialog {...props}/>);

        // Wired triggers

        case "wf_trg_periodically":
            return (<WiredTriggerPeriodicallyDialog {...props}/>);

        case "wf_trg_period_short":
            return (<WiredTriggerPeriodicallyShortDialog {...props}/>);

        case "wf_trg_period_long":
            return (<WiredTriggerPeriodicallyLongDialog {...props}/>);

        case "wf_trg_user_performs_action":
            return (<WiredTriggerUserPerformsActionDialog {...props}/>);

        case "wf_trg_clock_counter":
            return (<WiredTriggerClockCounterDialog {...props}/>);

        case "wf_trg_at_given_time":
            return (<WiredTriggerAtGivenTimeDialog {...props}/>);

        case "wf_trg_score_achieved":
            return (<WiredTriggerScoreAchievedDialog {...props}/>);

        case "wf_trg_recv_signal":
        case "wf_act_send_signal":
            return (<WiredSignalDialog {...props}/>);

        // Wired conditions
        case "wf_cnd_match_snapshot":
            return (<WiredConditionMatchToPositionStateDialog {...props}/>);
            
        case "wf_cnd_trggrer_on_frn":
            return (<WiredConditionUserOnFurnitureDialog {...props}/>);

        case "wf_cnd_furnis_hv_avtrs":
            return (<WiredConditionFurniHasUsersDialog {...props}/>);

        case "wf_cnd_has_furni_on":
            return (<WiredConditionHasFurnitureDialog {...props}/>);

        case "wf_cnd_triggerer_match":
            return (<WiredConditionTriggererMatchesDialog {...props}/>);

        case "wf_cnd_actor_dir":
            return (<WiredConditionUserDirectionMatchesDialog {...props}/>);
    }

    if(props.data.furnitureData.type.startsWith("wf_")) {
        return (
            <WiredDialog onClose={props.onClose}>
                <WiredFurniture furniture={props.data.furnitureData}/>

                <WiredDivider/>

                <WiredSection style={{ flexDirection: "row" }}>
                    <div style={{ flex: 1 }} />

                    <WiredButton onClick={props.onClose}>{getTranslation("creator.cancel")}</WiredButton>
                </WiredSection>
            </WiredDialog>
        );
    }

    return null;
}