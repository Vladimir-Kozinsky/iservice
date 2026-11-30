import classNames from "classnames";
import s from "./ShipmentInfo.module.scss";
import { CompleteTrackResult, ScanEvent, TrackResult } from "../../../../../store/reducers/RequestReducer/requestReducerTypes";
import { AppDispatch, RootState } from "../../../../../store/store";

type ShipmentInfoPropsType = {
    completeTrackResults: CompleteTrackResult;
}

const ShipmentInfo: React.FC<ShipmentInfoPropsType> = ({ completeTrackResults }) => {

    return (
        <div>
            {completeTrackResults.trackResults.map((trackResult: TrackResult) =>
                <div className={s.result__container}>
                    {trackResult.scanEvents.map((event: ScanEvent) => <Event event={event} />

                    )}
                </div>
            )}
        </div>
    )
}

export default ShipmentInfo;

type EventPropsType = {
    event: ScanEvent;
}

const Event: React.FC<EventPropsType> = ({ event }) => {
    const eventDate = new Date(event.date).toISOString().slice(0, 10);
    return (
        <div className={s.event__container} >
            <div className={s.event__date}>{eventDate}</div>
            <div className={s.event__location} >{event.scanLocation.city}</div>
            <div className={s.event__desc} >{event.eventDescription}</div>
            <div className={s.event__status} >{event.derivedStatus}</div>
        </div>
    )
}