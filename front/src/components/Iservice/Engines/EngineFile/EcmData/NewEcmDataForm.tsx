import { Field, Form, Formik, FormikHelpers } from "formik";
import s from "./NewEcmDataForm.module.scss";
import { Transition } from "react-transition-group";
import { useDispatch, useSelector } from "react-redux";
import React, { ChangeEvent, useRef, useState } from "react"
import { useNavigate } from "react-router-dom";
import { compose } from "@reduxjs/toolkit";
import { AppDispatch, RootState } from "../../../../../store/store";
import Input from "../../../../../common/inputs/Input";
import { EcmDataType, IAddEcmDataDto, IAircraft, ICreateEngineDto, SGERecord } from "../../../../../types/types";
import Button from "../../../../../common/buttons/Button";
import withSuccessMessage from "../../../../../HOC/wirhSuccessMessage";
import withErrorMessage from "../../../../../HOC/wirhErrorMessage";
import StoreTextArea from "../../../../../common/inputs/StoreTextArea";
import { addEcmData } from "../../../../../store/reducers/aircraftReducer/aircraftReducer";
import { parseSGE } from "../../../../../utils/utils";
import { join } from "path";
import Title from "../../../../../common/title/Title";
import classNames from "classnames";



const NewEcmDataForm: React.FC = () => {
    const aircraft = useSelector((state: RootState) => state.aircraft.choosedAircraft);
    const dispatch = useDispatch<AppDispatch>();
    const nodeRef = useRef(null);
    const [isLoader, setIsLoader] = useState<boolean | undefined>(false);
    const navigate = useNavigate();
    const [cruiseStr, setCruiseStr] = useState<string>('');
    const [takeoffStr, setTakeoffStr] = useState<string>('');



    const [data, setData] = useState<string[][] | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [selectedPhase, setSelectedPhase] =
        useState<string>("ALL");

    const handleFileUpload = async (
        event: ChangeEvent<HTMLInputElement>
    ): Promise<void> => {
        const file: File | undefined = event.target.files?.[0];

        if (!file) return;

        try {
            setError(null);
            setData(null);
            setSelectedPhase("ALL");
            const content: string = await file.text();
            const parsed: string[][] = parseSGE(content);
            setData(parsed);
        } catch (err: unknown) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Ошибка чтения SGE файла"
            );
        }
    };

    const sendDataHandler = async () => {

        const ecmData: IAddEcmDataDto = {
            engines: aircraft.engines,
            cruise: '',
            takeoff: '',
        }

        if (data) {
            for (let index = 0; index < data.length; index++) {
                const element = data[index].join('#');

                if (index === 0) ecmData.takeoff = element;
                if (index === 1) ecmData.cruise = element;
            }
        }

        await dispatch(addEcmData(ecmData))
    }

    return (
        <div className={s.newEngineForm}>
            {/* <h1 className={s.newEngineForm__header} >ADD ECM DATA</h1> */}



            <div className={s.loader}>
                <SGEUploader handleFileUpload={handleFileUpload} error={error} data={data} sendDataHandler={sendDataHandler} />
            </div>

            <div className={s.btns}>
                <Button text="Back" color="white"
                    handler={() => navigate(`/i-service/aircraft/${aircraft.msn}`)} btnType={"button"} />
            </div>


        </div >
    )

}

const EnhancedComponent = withSuccessMessage(NewEcmDataForm);

export default compose(withErrorMessage)(EnhancedComponent);




type SGEUploaderPropsType = {
    handleFileUpload: any;
    error: string | null;
    data: string[][] | null;
    sendDataHandler: any;
}

export const SGEUploader: React.FC<SGEUploaderPropsType> = ({ handleFileUpload, error, data, sendDataHandler }) => {

    const EcmData = () => data && data.map((flight: string[]) => {

        return (
            <div className={classNames(s.title, s.value)}>
                <span>{flight[0]}</span>
                <span>{flight[1]}</span>
                <span>{flight[2]}</span>
                <span>{flight[3]}</span>
                <span>{flight[4]}</span>
                <span>{flight[5]}</span>
                <span>{flight[6]}</span>
                <span>{flight[7]}</span>
                <span>{flight[8]}</span>
                <span>{flight[9]}</span>
                <span>{flight[10]}</span>
                <span>{flight[11]}</span>
                <span>{flight[12]}</span>
                <span>{flight[13]}</span>
                <span>{flight[14]}</span>
                <span>{flight[15]}</span>
                <span>{flight[16]}</span>
                <span>{flight[17]}</span>
                <span>{flight[18]}</span>
                <span>{flight[19]}</span>
                <span>{flight[20]}</span>
                <span>{flight[21]}</span>
                <span>{flight[22]}</span>
                <span>{flight[23]}</span>
                <span>{flight[24]}</span>
                <span>{flight[25]}</span>
                <span>{flight[26]}</span>
                <span>{flight[27]}</span>
                <span>{flight[28]}</span>
                <span>{flight[29]}</span>
                <span>{flight[30]}</span>
                <span>{flight[31]}</span>
                <span>{flight[32]}</span>
                <span>{flight[33]}</span>
            </div>
        )
    })

    return (
        <div>
            <h2>SGE File Reader</h2>

            <input
                type="file"
                accept=".sge,.txt"
                onChange={handleFileUpload}
            />
            <div className={s.button__container}>
                {data && <Button text="Add" color="green" handler={sendDataHandler} btnType={"button"} />}
            </div>

            {error && (
                <p style={{ color: "red" }}>{error}</p>
            )}

            {data && (
                <>
                    <div className={s.data__container}>
                        <div className={classNames(s.title)}>
                            <span>AIRCRAFT</span>
                            <span>FPHASE</span>
                            <span>DATE</span>
                            <span>ENGINE_BLEED_VALVE-1</span>
                            <span>ENGINE_BLEED_VALVE-2</span>
                            <span>ISOLATION_VALVE</span>
                            <span>ECS_PACK_VALVE-1</span>
                            <span>ECS_PACK_VALVE-2</span>
                            <span>ALTITUDE</span>
                            <span>TOTAL_AIR_TEMPERATURE</span>
                            <span>COMPUTED_AIR_SPEED</span>
                            <span>MACH</span>
                            <span>FAN_SPEED_(INDICATED)-1</span>
                            <span>EXHAUST_GAS_TEMP_(EGT)-1</span>
                            <span>CORE_SPEED-1</span>
                            <span>FUEL_FLOW-1</span>
                            <span>OIL_PRESSURE-1</span>
                            <span>OIL_TEMPERATURE-1</span>
                            <span>FAN_VIB_(FAN_PICKUP)-1</span>
                            <span>FAN_VIB_(REAR_PICKUP)-1</span>
                            <span>CORE_VIB_(FAN_PICKUP)-1</span>
                            <span>CORE_VIB_(REAR_PICKUP)-1</span>
                            <span>THROTTLE_LEVER_ANGLE-1</span>
                            <span>FAN_SPEED_(INDICATED)-2</span>
                            <span>EXHAUST_GAS_TEMP_(EGT)-2</span>
                            <span>CORE_SPEED-2</span>
                            <span>FUEL_FLOW-2</span>
                            <span>OIL_PRESSURE-2</span>
                            <span>OIL_TEMPERATURE-2</span>
                            <span>FAN_VIB_(FAN_PICKUP)-2</span>
                            <span>FAN_VIB_(REAR_PICKUP)-2</span>
                            <span>CORE_VIB_(FAN_PICKUP)-2</span>
                            <span>CORE_VIB_(REAR_PICKUP)-2</span>
                            <span>THROTTLE_LEVER_ANGLE-2</span>
                        </div>

                        {EcmData()}
                    </div>
                </>
            )}

        </div>
    );
}