import { Field, Form, Formik, FormikHelpers } from "formik";
import s from "./NewEcmDataForm.module.scss";
import { Transition } from "react-transition-group";
import { useDispatch, useSelector } from "react-redux";
import React, { useRef, useState } from "react"
import { useNavigate } from "react-router-dom";
import { compose } from "@reduxjs/toolkit";
import { AppDispatch, RootState } from "../../../../../store/store";
import Input from "../../../../../common/inputs/Input";
import { EcmDataType, IAddEcmDataDto, IAircraft, ICreateEngineDto } from "../../../../../types/types";
import Button from "../../../../../common/buttons/Button";
import withSuccessMessage from "../../../../../HOC/wirhSuccessMessage";
import withErrorMessage from "../../../../../HOC/wirhErrorMessage";
import StoreTextArea from "../../../../../common/inputs/StoreTextArea";
import { addEcmData } from "../../../../../store/reducers/aircraftReducer/aircraftReducer";



const NewEcmDataForm: React.FC = () => {
    const aircraft = useSelector((state: RootState) => state.aircraft.choosedAircraft);
    const dispatch = useDispatch<AppDispatch>();
    const nodeRef = useRef(null);
    const [isLoader, setIsLoader] = useState<boolean | undefined>(false);
    const navigate = useNavigate();
    const [cruiseStr, setCruiseStr] = useState<string>('');
    const [takeoffStr, setTakeoffStr] = useState<string>('');

    return (
        <div className={s.newEngineForm}>

            <h1 className={s.newEngineForm__header} >ADD ECM DATA</h1>
            <Formik
                initialValues={{
                    engines: aircraft.engines,
                    cruise: '',
                    takeoff: '',
                }}
                validate={values => {
                    interface ICreateAircraftErrorsDto {
                        aircraftId?: string,
                        cruise?: string;
                        takeoff?: string;
                    }
                    const errors: ICreateAircraftErrorsDto = {};
                    if (!values.cruise) errors.cruise = 'Cruise data is required';
                    if (!values.takeoff) errors.takeoff = 'Take off data is required';
                    return errors;
                }}
                onSubmit={(values: IAddEcmDataDto) => {
                    (async () => {
                        values.engines = aircraft.engines;
                        setIsLoader(true);
                        console.log(values)
                        await dispatch(addEcmData(values));
                        setIsLoader(false);
                    })()

                }}
            >{({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                handleSubmit,
            }) => (
                <Form className={s.newEngineForm__container}>
                    <div className={s.inputs}>
                        <div className={s.inputs__section} >
                            <h3 className={s.inputs__section__header}>CRUISE</h3>
                            <div className={s.inputs__block}>
                                <label>Cruise ecm data<span>*</span></label>
                                <Field type="type" id="cruise" name="cruise" touched={(value: string) => setCruiseStr(value)} //style={{ width: "96%" }}
                                    placeholder="" error={errors.cruise} as={StoreTextArea} />
                            </div>
                        </div>
                        <div className={s.inputs__section} >
                            <h3 className={s.inputs__section__header}>TAKEOFF</h3>
                            <div className={s.inputs__block}>
                                <label>Take off ecm data<span>*</span></label>
                                <Field type="tsn" id="takeoff" name="takeoff" touched={(value: string) => setTakeoffStr(value)}
                                    placeholder="" error={errors.takeoff} as={StoreTextArea} />
                            </div>
                        </div>
                    </div>
                    <div className={s.btns}>
                        <Button text="Back" color="white"
                            handler={() => navigate(`/i-service/aircraft/${aircraft.msn}`)} btnType={"button"} />
                        <Button text="Add" color="green" btnType="submit" />
                    </div>
                </Form>
            )}
            </Formik>

        </div >
    )
}

const EnhancedComponent = withSuccessMessage(NewEcmDataForm);

export default compose(withErrorMessage)(EnhancedComponent);
