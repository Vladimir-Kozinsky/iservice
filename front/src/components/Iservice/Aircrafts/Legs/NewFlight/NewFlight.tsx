import { Field, Form, Formik } from "formik";
import s from "./NewFlight.module.scss";
import { ICreateLegDto } from "../../../../../store/reducers/legReducer/legReducerTypes";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../../../store/store";
import { IEngine, IGear } from "../../../../../types/types";
import Input from "../../../../../common/inputs/Input";
import Button from "../../../../../common/buttons/Button";
import { useNavigate } from "react-router-dom";
import { calcTime, normalizeDate } from "../../../../../utils/utils";
import { createLeg, recognizeFlight } from "../../../../../store/reducers/legReducer/legReducer";
import { compose } from "@reduxjs/toolkit";
import withErrorMessage from "../../../../../HOC/wirhErrorMessage";
import withSuccessMessage from "../../../../../HOC/wirhSuccessMessage";
import { useEffect, useState } from "react";
import LegInput from "../../../../../common/inputs/LegInput/LegInput";

// const recognizedData = {
//     type: {
//         "value": "B737",
//         "confidence": 0.99
//     },
//     regNumber: {
//         "value": "7Q-ASC",
//         "confidence": 0.99
//     },
//     logNumber: {
//         "value": "000022",
//         "confidence": 0.99
//     },
//     depDate: {
//         "value": "08.09.26",
//         "confidence": 0.99
//     },
//     flightNumber: {
//         "value": "3702",
//         "confidence": 0.99
//     },
//     from: {
//         "value": "VECC",
//         "confidence": 0.99
//     },
//     to: {
//         "value": "OMRK",
//         "confidence": 0.99
//     },
//     blockOff: {
//         "value": "08:50",
//         "confidence": 0.99,
//         "rawValue": "08,50",
//         "requiresReview": false
//     },
//     takeOff: {
//         "value": null,
//         "confidence": 0.99,
//         "rawValue": "09/05",
//         "requiresReview": true
//     },
//     landing: {
//         "value": "13:25",
//         "confidence": 0.99,
//         "rawValue": "13 25",
//         "requiresReview": false
//     },
//     blockOn: {
//         "value": "13:30",
//         "confidence": 0.987,
//         "rawValue": "13 30",
//         "requiresReview": false
//     },
//     oilLeft: {
//         "value": null,
//         "confidence": 0.822
//     },
//     oilRight: {
//         "value": null,
//         "confidence": 0.766
//     }
// }

const NewFlight = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const aircraft = useSelector((state: RootState) => state.aircraft.choosedAircraft);
    const installedEngines = useSelector((state: RootState) => state.aircraft.installedEngines);
    const installedGears = useSelector((state: RootState) => state.aircraft.installedGears);
    const recognizedFlight = useSelector((state: RootState) => state.leg.recognizedFlight);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [pdfUrl, setPdfUrl] = useState<string | null>(null);
    const [result, setResult] = useState<any | null>(null);
    const engines = installedEngines.map((engine: IEngine) => {
        return {
            msn: engine.msn,
        }
    })
    const gears = installedGears.map((gear: IGear) => {
        return {
            sn: gear.sn,
        }
    })

    const onChangeTime = (e: any, setFieldValue: any, values: any) => {
        const takeOff = e.target.id === 'takeOff' ? e.target.value : values.takeOff;
        const landing = e.target.id === 'landing' ? e.target.value : values.landing;
        const blockOff = e.target.id === 'blockOff' ? e.target.value : values.blockOff;
        const blockOn = e.target.id === 'blockOn' ? e.target.value : values.blockOn;
        const date = e.target.id === 'depDate' ? e.target.value : values.depDate;
        const flightTime = calcTime(date, takeOff, landing);
        setFieldValue(`${e.target.id}`, e.target.value);
        setFieldValue('flightTime', flightTime);
        setFieldValue('blockTime', calcTime(date, blockOff, blockOn));
        if (e.target.id === 'takeOff' || e.target.id === 'landing') {
            onChangeFH(setFieldValue, flightTime);
        }
    }

    const onChangeFH = (setFieldValue: any, flightTime: any) => {
        const fh = aircraft.fh ? aircraft.fh : "0:00";
        const fc = aircraft.fc ? aircraft.fc : "00";
        const currentTimemm = (+fh.split(':')[0] * 60) + (+fh.split(':')[1]);
        const newTimemm = (+flightTime.split(':')[0] * 60) + (+flightTime.split(':')[1]);
        const totalTimemm = currentTimemm + newTimemm;
        const hh = Math.floor(totalTimemm / 60);
        const mm = totalTimemm % 60;
        setFieldValue('fh', `${hh}:${mm}`);
        setFieldValue('fc', `${+fc + 1}`);
    }



    const uploadPdf = async (file: File, setFieldValue: (field: string, value: any) => void) => {
        if (file.type !== 'application/pdf') {
            setError('Выберите PDF-файл');
            return;
        }

        if (file.size > 4 * 1024 * 1024) {
            setError('Максимальный размер файла 4 МБ');
            return;
        }

        setError('');
        setResult(null);

        const url = URL.createObjectURL(file);
        setPdfUrl(url);

        const formData = new FormData();
        formData.append('file', file);

        setLoading(true);

        try {

            const recognizedData = await dispatch(recognizeFlight(formData)).unwrap();
            setFieldValue('logNumber', recognizedData.logNumber.value)
            // setFieldValue('depDate', recognizedData.depDate.value)
            setFieldValue('flightNumber', recognizedData.flightNumber.value)
            setFieldValue('from', recognizedData.from.value)
            setFieldValue('to', recognizedData.to.value)
            setFieldValue('blockOff', recognizedData.blockOff.value)
            setFieldValue('takeOff', recognizedData.takeOff.value)
            setFieldValue('landing', recognizedData.landing.value)
            setFieldValue('blockOn', recognizedData.blockOn.value)

            const rawDate = recognizedData.depDate?.value;
            let normalizedDate = normalizeDate(rawDate);
            setFieldValue('depDate', normalizedDate)

            console.log(normalizedDate, recognizedData.depDate?.value)
            if (recognizedData.takeOff.value && recognizedData.landing.value && normalizedDate) {

                const flightTime = calcTime(normalizedDate, recognizedData.takeOff.value, recognizedData.landing.value);
                setFieldValue('flightTime', flightTime)
            }

            if (recognizedData.blockOff.value && recognizedData.blockOn.value && normalizedDate) {
                const blockTime = calcTime(normalizedDate, recognizedData.blockOff.value, recognizedData.blockOn.value)
                setFieldValue('blockTime', blockTime)
            }

        } catch (err) {
            setError(
                err instanceof Error ? err.message : 'Ошибка загрузки',
            );
        } finally {

            setLoading(false);
        }
    };


    useEffect(() => {
        return () => {
            if (pdfUrl) URL.revokeObjectURL(pdfUrl);
        };
    }, [pdfUrl]);

    useEffect(() => {


    }, [loading]);

    return (
        <div className={s.leg} >
            <h1 className={s.leg__header} >New Flight</h1>

            <Formik
                initialValues={{
                    aircraft: aircraft.msn,
                    engines: engines,
                    gears: gears,
                    apu: '',
                    logNumber: '',
                    depDate: '',
                    flightNumber: '',
                    from: '',
                    to: '',
                    blockOff: '',
                    takeOff: '',
                    landing: '',
                    blockOn: '',
                    flightTime: '',
                    blockTime: '',
                    fh: '',
                    fc: '',
                }}
                validate={values => {
                    interface INewLimitErrorsDto {
                    }
                    const errors: INewLimitErrorsDto = {};
                    return errors;
                }}
                onSubmit={(values: ICreateLegDto) => {
                    (async () => {
                        values.aircraft = aircraft.msn;
                        values.apu = aircraft.apu.msn;
                        values.engines = engines;
                        values.gears = gears;
                        await dispatch(createLeg(values));
                    })()
                }}
            >{({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                handleSubmit,
                setFieldValue
            }) => (
                <Form className={s.leg__container}>

                    {/* <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))',
                            gap: 20,
                            marginTop: 20,
                        }}
                    ></div> */}
                    <div className={s.inputs}>
                        <div className={s.inputs__block}>
                            <label>Aircraft FH<span>*</span></label>
                            <Field type="text" id="fh" name="fh"
                                placeholder="" disabled error={errors.fh} as={LegInput} />
                        </div>
                        <div className={s.inputs__block}>
                            <label>Aircraft FC<span>*</span></label>
                            <Field type="text" id="fc" name="fc"
                                placeholder="" disabled error={errors.fc} as={LegInput} />
                        </div>


                    </div>
                    <div className={s.inputs}>
                        <div className={s.inputs__block}>
                            <label>ATL page No.<span>*</span></label>
                            <Field type="text" id="logNumber" name="logNumber"
                                placeholder="ATL No." as={LegInput} />
                            <span>{recognizedFlight?.logNumber.confidence && `${recognizedFlight?.logNumber.confidence * 100} %`}</span>
                        </div>
                        <div className={s.inputs__block}>
                            <label>Depature date<span>*</span></label>
                            <Field type="date" id="depDate" name="depDate"
                                placeholder="" onChange={(e: any) => onChangeTime(e, setFieldValue, values)} error={errors.depDate} as={LegInput} />
                            <span>{recognizedFlight?.depDate.confidence && `${recognizedFlight?.depDate.confidence * 100} %`}</span>
                        </div>

                        <div className={s.inputs__block}>
                            <label>Flight Number<span>*</span></label>
                            <Field type="text" id="flightNumber" name="flightNumber"
                                placeholder="Flight Number" error={errors.flightNumber} as={LegInput} />
                            <span>{recognizedFlight?.flightNumber.confidence && `${recognizedFlight?.flightNumber.confidence * 100} %`}</span>
                        </div>

                        <div className={s.inputs__block}>
                            <label>Dep. Airport<span>*</span></label>
                            <Field type="text" id="from" name="from"
                                placeholder="Depature Airport" error={errors.from} as={LegInput} />
                            <span>{recognizedFlight?.from.confidence && `${recognizedFlight?.from.confidence * 100} %`}</span>
                        </div>

                        <div className={s.inputs__block}>
                            <label>Dest. Airport<span>*</span></label>
                            <Field type="text" id="to" name="to"
                                placeholder="Destination Airport" error={errors.to} as={LegInput} />
                            <span>{recognizedFlight?.to.confidence && `${recognizedFlight?.to.confidence * 100} %`}</span>
                        </div>

                        <div className={s.inputs__block}>
                            <label>Block Off<span>*</span></label>
                            <Field type="time" id="blockOff" name="blockOff"
                                placeholder="Block Off" error={errors.blockOff}
                                onChange={(e: any) => onChangeTime(e, setFieldValue, values)}
                                as={LegInput} />
                            <span>{recognizedFlight?.blockOff.confidence && `${recognizedFlight?.blockOff.confidence * 100} %`}</span>
                        </div>

                        <div className={s.inputs__block}>
                            <label>Take Off<span>*</span></label>
                            <Field type="time" id="takeOff" name="takeOff"
                                placeholder="Take Off" error={errors.takeOff}
                                onChange={(e: any) => onChangeTime(e, setFieldValue, values)}
                                as={LegInput} />
                            <span>{recognizedFlight?.takeOff.confidence && `${recognizedFlight?.takeOff.confidence * 100} %`}</span>
                        </div>

                        <div className={s.inputs__block}>
                            <label>Landing<span>*</span></label>
                            <Field type="time" id="landing" name="landing"
                                placeholder="Landing" error={errors.landing}
                                onChange={(e: any) => onChangeTime(e, setFieldValue, values)}
                                as={LegInput} />
                            <span>{recognizedFlight?.landing.confidence && `${recognizedFlight?.landing.confidence * 100} %`}</span>
                        </div>

                        <div className={s.inputs__block}>
                            <label>Block On<span>*</span></label>
                            <Field type="time" id="blockOn" name="blockOn"
                                placeholder="Block On" error={errors.blockOn}
                                onChange={(e: any) => onChangeTime(e, setFieldValue, values)}
                                as={LegInput} />
                            <span>{recognizedFlight?.blockOn.confidence && `${recognizedFlight?.blockOn.confidence * 100} %`}</span>
                        </div>

                        <div className={s.inputs__block}>
                            <label>Flight Time<span>*</span></label>
                            <Field type="text" id="flightTime" name="flightTime"
                                placeholder="" disabled error={errors.flightTime} as={LegInput} />
                        </div>

                        <div className={s.inputs__block}>
                            <label>Block Time<span>*</span></label>
                            <Field type="text" id="blockTime" name="blockTime"
                                placeholder="" disabled error={errors.blockTime} as={LegInput} />
                        </div>

                        <Button text="Add" color="green" btnType="submit" />


                    </div>
                    <input className={s.input__file}
                        type="file"
                        accept="application/pdf,.pdf"
                        disabled={loading}
                        onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) void uploadPdf(file, setFieldValue);
                            e.target.value = '';
                        }}
                    />
                    {loading && <p>ATL recognizing...</p>}
                    {error && <p role="alert">{error}</p>}



                    <div>
                        {pdfUrl && (
                            <iframe
                                src={pdfUrl}
                                title="Aircraft Technical Log PDF"
                                style={{
                                    width: '100%',
                                    height: 650,
                                    border: '1px solid #ddd',
                                    borderRadius: 8,
                                }}
                            />
                        )}
                    </div>
                    <div className={s.btns}>
                        <Button text="Back" color="white"
                            handler={() => navigate(`/i-service/aircraft/${aircraft.msn}/legs`)} btnType={"button"} />

                    </div>
                </Form>
            )}
            </Formik>
        </div >
    )
}

const EnhancedComponent = withSuccessMessage(NewFlight);

export default compose(withErrorMessage)(EnhancedComponent);