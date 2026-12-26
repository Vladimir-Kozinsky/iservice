import React, { useEffect, useState } from "react";
import s from "./Chart.module.scss";
import ReactECharts from 'echarts-for-react';
import { useDispatch, useSelector } from "react-redux";

import FormSelect from "../../../../../common/Select/Select";
import { EcmDataType, IAircraft, IEngine, IGetEcmDataDto } from "../../../../../types/types";
import { AppDispatch, RootState } from "../../../../../store/store";
import { Field, Form, Formik, FormikHelpers } from "formik";
import Input from "../../../../../common/inputs/Input";
import Button from "../../../../../common/buttons/Button";
import { getEcmData } from "../../../../../store/reducers/aircraftReducer/aircraftReducer";
import { calculateDays, movingAverage } from "../../../../../utils/utils";





const Chart: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const aircraft = useSelector((state: RootState) => state.aircraft.choosedAircraft);
    const ecm = useSelector((state: RootState) => state.aircraft.ecm);
    const installedEngines = useSelector((state: RootState) => state.aircraft.installedEngines);
    const [selectOption, setSelectOptions] = useState<number>(365);
    const [searchParam, setSearchParam] = useState({ from: '', to: '' });
    const [isLoader, setIsLoader] = useState<boolean | undefined>(false);



    const options = [
        { value: 30, label: '30 days' },
        { value: 60, label: '60 days' },
        { value: 181, label: '181 days' },
        { value: 365, label: '365 days' },
    ]

    useEffect(() => {
        dispatch(getEcmData({
            engines: aircraft.engines,
            range: selectOption
        }));
    }, [selectOption])


    return (
        <div className={s.chart__container} >
            <div className={s.chart__header}>
                <div className={s.chart__header__item}>
                    <span className={s.title}>Operator</span>
                    <span className={s.value}>Zebu Air</span>
                </div>
                <div className={s.chart__header__item}>
                    <span className={s.title}>Aircraft Type</span>
                    <span className={s.value}>{aircraft.type}</span>
                </div>
                <div className={s.chart__header__item}>
                    <span className={s.title}>Tile</span>
                    <span className={s.value}>{aircraft.regNum}</span>
                </div>
                <div className={s.chart__header__item}>
                    <span className={s.title}>Engine Model</span>
                    <span className={s.value}>CFM56-3</span>
                </div>
                <div className={s.chart__header__item}>
                    <span className={s.title}>ESN</span>
                    <span className={s.value}>#1 {installedEngines[0].msn}, #2 {installedEngines[1].msn}</span>
                </div>
            </div>
            <div className={s.select__wrapper}>
                <Formik
                    initialValues={{
                        engines: aircraft.engines,
                        range: selectOption,
                        from: '',
                        to: ''
                    }}
                    validate={values => {
                        interface IGetLegsErrorsDto {
                            from?: string;
                            to?: string;

                        }
                        const errors: IGetLegsErrorsDto = {};
                        if (!values.from) errors.from = 'Date is required';
                        if (!values.to) errors.to = 'Date is required';
                        return errors;
                    }}
                    onSubmit={(
                        values: IGetEcmDataDto) => {
                        (async () => {
                            if (values.from && values.to) {
                                setSearchParam({ from: values.from, to: values.to });
                            }
                            setIsLoader(true);
                            console.log({ engines: aircraft.engines, from: values.from, to: values.to, range: selectOption })
                            // await dispatch(getEcmData({ engines: aircraft.engines, from: values.from, to: values.to, range: selectOption }));
                            setIsLoader(false);
                        })()

                    }}
                >
                    {({
                        values,
                        errors,
                        touched,
                        setFieldValue,
                        handleChange,
                        handleBlur,
                        handleSubmit,
                    }) => (
                        <Form className={s.legs__filter}>
                            <div className={s.value__wrap}>
                                <label>From</label>
                                <Field type='date' id='from' name='from'
                                    style={{
                                        'font': 'inherit',
                                        'height': '37px',
                                        'border-radius': '4px',
                                        border: '0.5px solid #cccccc'
                                    }}
                                    placeholder='' error={errors.from} as={Input}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                        const newDate = e.target.value;
                                        // Обновляем значение Formik
                                        setFieldValue('from', newDate);
                                        // Отправляем запрос
                                        dispatch(getEcmData({ engines: aircraft.engines, from: newDate, to: values.to, range: selectOption }))
                                    }}
                                />
                            </div>
                            <div className={s.value__wrap}>
                                <label>To</label>
                                <Field type='date' id='to' name='to'
                                    style={{
                                        'font': 'inherit',
                                        'height': '37px',
                                        'border-radius': '4px',
                                        border: '0.5px solid #cccccc'
                                    }}
                                    placeholder='' error={errors.from} as={Input}

                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                        const newDate = e.target.value;
                                        // Обновляем значение Formik
                                        setFieldValue('to', newDate);
                                        // Отправляем запрос
                                        dispatch(getEcmData({ engines: aircraft.engines, from: values.from, to: newDate, range: selectOption }))
                                    }}
                                />
                            </div>
                            {/* <Button text="Search" color="white" btnType="submit" /> */}
                        </Form>
                    )}
                </Formik>
                <FormSelect options={options} onChange={(value: { lanel: string, value: number }) =>
                    dispatch(getEcmData({ engines: aircraft.engines, range: value.value }))
                }

                    customStyles={''} error={'failue'} setSelectedOption={setSelectOptions} defaultValue={{ value: 60, label: '60 days' }} errorMessage={'error'} />
            </div>

            {(ecm?.eng1 || ecm?.eng2) && <EgtTakeOff eng1={ecm?.eng1} eng2={ecm?.eng2} engines={installedEngines} />}

            {(ecm?.eng1 || ecm?.eng2) && <EgtTakeOffMargin eng1={ecm?.eng1} eng2={ecm?.eng2} engines={installedEngines} />}
            {(ecm?.eng1 || ecm?.eng2) && <EgtTakeOffHotDayMargin eng1={ecm?.eng1} eng2={ecm?.eng2} engines={installedEngines} />}
            {(ecm?.eng1 || ecm?.eng2) && <EgtCruise eng1={ecm?.eng1} eng2={ecm?.eng2} engines={installedEngines} />}
            {(ecm?.eng1 || ecm?.eng2) && <FuelFlowTakeOff eng1={ecm?.eng1} eng2={ecm?.eng2} engines={installedEngines} />}
            {(ecm?.eng1 || ecm?.eng2) && <FuelFlowCruise eng1={ecm?.eng1} eng2={ecm?.eng2} engines={installedEngines} />}
            {(ecm?.eng1 || ecm?.eng2) && <CoreVibTakeOff eng1={ecm?.eng1} eng2={ecm?.eng2} engines={installedEngines} />}
            {(ecm?.eng1 || ecm?.eng2) && <CoreVibCruise eng1={ecm?.eng1} eng2={ecm?.eng2} engines={installedEngines} />}
            {(ecm?.eng1 || ecm?.eng2) && <FanVibTakeOff eng1={ecm?.eng1} eng2={ecm?.eng2} engines={installedEngines} />}
            {(ecm?.eng1 || ecm?.eng2) && <FanVibCruise eng1={ecm?.eng1} eng2={ecm?.eng2} engines={installedEngines} />}
        </div>
    )
}

export default Chart;

type ChartPropsType = {
    eng1: EcmDataType[];
    eng2: EcmDataType[];
    engines: IEngine[];
}

export const EgtTakeOff: React.FC<ChartPropsType> = ({ eng1, eng2, engines }) => {
    const data1: [string, number][] = eng1
        .filter((item: EcmDataType) => item.FPHASE === 'TAKEOFF')
        .map((item: EcmDataType) => [item.DATE, item.EXHAUST_GAS_TEMP]);

    const data2: [string, number][] = eng2
        .filter((item: EcmDataType) => item.FPHASE === 'TAKEOFF')
        .map((item: EcmDataType) => [item.DATE, item.EXHAUST_GAS_TEMP]);



    const egt1 = data1.map(item => item ? item[1] : '') as number[];
    const egt2 = data2.map(item => item ? item[1] : '') as number[];

    const egt: number[] = [...egt1, ...egt2]

    const min = Math.min(...egt);
    const max = Math.max(...egt);

    let chartInfo: string = '';

    if (data1.length && data1[0][0].length) {
        chartInfo = `${data1[0][0].slice(0, 11)} -${data1[data1.length - 1][0].slice(0, 11)} (${calculateDays(data1)} Days) | ${data1.length} DATA POINTS`
    }

    const option = {
        xAxis: {
            type: 'category'
        },
        yAxis: {
            type: 'value',
            name: 'Y1-deg C',
            nameLocation: 'middle',
            nameGap: 50,
            min: Math.round((min - 25) / 25) * 25,
            max: Math.round((max + 25) / 25) * 25,
        },
        series: [
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'blue',
                    borderWidth: 1
                },
                data: data1
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'green',
                    borderWidth: 1
                },
                data: data2
            }
        ],
        dataZoom: [
            {
                type: 'slider',
                xAxisIndex: 0
            },
            {
                type: 'inside',
                xAxisIndex: 0
            }
        ],
        grid: {
            left: 20,
            right: 20,
            top: 30,
            bottom: 110
        },

    };
    return (
        <div className={s.chart__wrapper}>
            <h3 className={s.chart__title}>Plot 1</h3>
            <span className={s.chart_info}>{chartInfo}</span>
            <ReactECharts option={option} className={s.chart} style={{ height: 300 }} />
            <div><span>Y1 - Exhaust Gas Temperature | TAKEOFF | Raw</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{engines[1].msn}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{engines[1].msn}</span>
            </div>
        </div>
    )
}

export const EgtTakeOffMargin: React.FC<ChartPropsType> = ({ eng1, eng2, engines }) => {
    const data1: [string, number][] = eng1
        .filter((item: EcmDataType) => item.FPHASE === 'TAKEOFF')
        .map((item: EcmDataType) => [item.DATE, 930 - item.EXHAUST_GAS_TEMP]);

    const data2: [string, number][] = eng2
        .filter((item: EcmDataType) => item.FPHASE === 'TAKEOFF')
        .map((item: EcmDataType) => [item.DATE, 930 - item.EXHAUST_GAS_TEMP]);

    const egt1 = data1.map(item => item ? item[1] : '') as number[];
    const egt2 = data2.map(item => item ? item[1] : '') as number[];

    const egt: number[] = [...egt1, ...egt2]

    const min = Math.min(...egt);
    const max = Math.max(...egt);

    let chartInfo: string = '';

    if (data1.length && data1[0][0].length) {
        chartInfo = `${data1[0][0].slice(0, 11)} -${data1[data1.length - 1][0].slice(0, 11)} (${calculateDays(data1)} Days) | ${data1.length} DATA POINTS`
    }


    const option = {
        xAxis: {
            type: 'category'
        },
        yAxis: {
            type: 'value',
            name: 'Y1-deg C',
            nameLocation: 'middle',
            nameGap: 50,
            min: Math.round((min - 25) / 25) * 25,
            max: Math.round((max + 25) / 25) * 25,
        },
        series: [
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'blue',
                    borderWidth: 1
                },
                data: data1
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'blue',
                },
                itemStyle: {
                    color: 'blue',
                    borderColor: 'blue',
                    borderWidth: 1
                },
                data: movingAverage(data1, 5),
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'green',
                    borderWidth: 1
                },
                data: data2
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'green',
                },
                itemStyle: {
                    color: 'green',
                    borderColor: 'green',
                    borderWidth: 1
                },
                data: movingAverage(data2, 5),
            },
        ],
        dataZoom: [
            {
                type: 'slider',
                xAxisIndex: 0,

            },
            {
                type: 'inside',
                xAxisIndex: 0
            }
        ],
        grid: {
            left: 20,
            right: 20,
            top: 30,
            bottom: 110
        },

    };
    return (
        <div className={s.chart__wrapper}>
            <h3 className={s.chart__title}>Plot 2</h3>
            <span className={s.chart_info}>{chartInfo}</span>
            <ReactECharts option={option} className={s.chart} style={{ height: 300 }} />
            <div><span>Y1 - EGT Margin | TAKEOFF | Raw</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{engines[1].msn}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{engines[1].msn}</span>
            </div>
            <div><span>Y1 - EGT Margin | TAKEOFF | Smoothed</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{engines[1].msn}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{engines[1].msn}</span>
            </div>
        </div>
    )
}
export const EgtTakeOffHotDayMargin: React.FC<ChartPropsType> = ({ eng1, eng2, engines }) => {
    const data1: [string, number][] = eng1
        .filter((item: EcmDataType) => item.FPHASE === 'TAKEOFF' && item.TOTAL_AIR_TEMPERATURE >= 30)
        .map((item: EcmDataType) => [item.DATE, 930 - item.EXHAUST_GAS_TEMP]);

    const data2: [string, number][] = eng2
        .filter((item: EcmDataType) => item.FPHASE === 'TAKEOFF' && item.TOTAL_AIR_TEMPERATURE >= 30)
        .map((item: EcmDataType) => [item.DATE, 930 - item.EXHAUST_GAS_TEMP]);


    const egt1 = data1.map(item => item ? item[1] : '') as number[];
    const egt2 = data2.map(item => item ? item[1] : '') as number[];

    const egt: number[] = [...egt1, ...egt2]

    const min = Math.min(...egt);
    const max = Math.max(...egt);

    let chartInfo: string = '';

    if (data1.length && data1[0][0].length) {
        chartInfo = `${data1[0][0].slice(0, 11)} -${data1[data1.length - 1][0].slice(0, 11)} (${calculateDays(data1)} Days) | ${data1.length} DATA POINTS`
    }

    const option = {
        xAxis: {
            type: 'category'
        },
        yAxis: {
            type: 'value',
            name: 'Y1-deg C',
            nameLocation: 'middle',
            nameGap: 50,
            min: Math.round((min - 25) / 25) * 25,
            max: Math.round((max + 25) / 25) * 25,
        },
        series: [
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'blue',
                    borderWidth: 1
                },
                data: data1
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'blue',
                },
                itemStyle: {
                    color: 'blue',
                    borderColor: 'blue',
                    borderWidth: 1
                },
                data: movingAverage(data1, 5),
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'green',
                    borderWidth: 1
                },
                data: data2
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'green',
                },
                itemStyle: {
                    color: 'green',
                    borderColor: 'green',
                    borderWidth: 1
                },
                data: movingAverage(data2, 5),
            },
        ],
        dataZoom: [
            {
                type: 'slider',
                xAxisIndex: 0
            },
            {
                type: 'inside',
                xAxisIndex: 0
            }
        ],
        grid: {
            left: 20,
            right: 20,
            top: 30,
            bottom: 110
        },

    };
    return (
        <div className={s.chart__wrapper}>
            <h3 className={s.chart__title}>Plot 3</h3>
            <span className={s.chart_info}>{chartInfo}</span>
            <ReactECharts option={option} className={s.chart} style={{ height: 300 }} />
            <div><span>Y1 - EGT Hot Day Margin | TAKEOFF | Raw</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{engines[1].msn}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{engines[1].msn}</span>
            </div>
            <div><span>Y1 - EGT Hot Day Margin | TAKEOFF | Smoothed</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{engines[1].msn}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{engines[1].msn}</span>
            </div>
        </div>
    )
}

export const EgtCruise: React.FC<ChartPropsType> = ({ eng1, eng2, engines }) => {
    const data1: [string, number][] = eng1
        .filter((item: EcmDataType) => item.FPHASE === 'CRUISE')
        .map((item: EcmDataType) => [item.DATE, item.EXHAUST_GAS_TEMP]);

    const data2: [string, number][] = eng2
        .filter((item: EcmDataType) => item.FPHASE === 'CRUISE')
        .map((item: EcmDataType) => [item.DATE, item.EXHAUST_GAS_TEMP]);

    const egt1 = data1.map(item => item ? item[1] : '') as number[];
    const egt2 = data2.map(item => item ? item[1] : '') as number[];

    const egt: number[] = [...egt1, ...egt2]

    const min = Math.min(...egt);
    const max = Math.max(...egt);

    let chartInfo: string = '';

    if (data1.length && data1[0][0].length) {
        chartInfo = `${data1[0][0].slice(0, 11)} -${data1[data1.length - 1][0].slice(0, 11)} (${calculateDays(data1)} Days) | ${data1.length} DATA POINTS`
    }

    const option = {
        xAxis: {
            type: 'category'
        },
        yAxis: {
            type: 'value',
            internal: 50,
            name: 'Y1-deg C',
            nameLocation: 'middle',
            nameGap: 50,
            min: Math.round((min - 25) / 25) * 25,
            max: Math.round((max + 25) / 25) * 25,
        },
        series: [
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'blue',
                    borderWidth: 1
                },
                data: data1
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'green',
                    borderWidth: 1
                },
                data: data2
            }
        ],
        dataZoom: [
            {
                type: 'slider',
                xAxisIndex: 0
            },
            {
                type: 'inside',
                xAxisIndex: 0
            }
        ],
        grid: {
            left: 20,
            right: 20,
            top: 30,
            bottom: 110
        },

    };
    return (
        <div className={s.chart__wrapper}>
            <h3 className={s.chart__title}>Plot 4</h3>
            <span className={s.chart_info}>{chartInfo}</span>
            <ReactECharts option={option} className={s.chart} style={{ height: 300 }} />
            <div><span>Y1 - Exhaust Gas Temperature | CRUISE | Raw</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{engines[0].msn}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{engines[1].msn}</span>
            </div>
        </div>
    )
}

export const FuelFlowTakeOff: React.FC<ChartPropsType> = ({ eng1, eng2, engines }) => {
    const data1: [string, number][] = eng1
        .filter((item: EcmDataType) => item.FPHASE === 'TAKEOFF')
        .map((item: EcmDataType) => [item.DATE, item.FUEL_FLOW]);

    const data2: [string, number][] = eng2
        .filter((item: EcmDataType) => item.FPHASE === 'TAKEOFF')
        .map((item: EcmDataType) => [item.DATE, item.FUEL_FLOW]);

    const egt1 = data1.map(item => item ? item[1] : '') as number[];
    const egt2 = data2.map(item => item ? item[1] : '') as number[];

    const egt: number[] = [...egt1, ...egt2]

    const min = Math.min(...egt);
    const max = Math.max(...egt);

    let chartInfo: string = '';

    if (data1.length && data1[0][0].length) {
        chartInfo = `${data1[0][0].slice(0, 11)} -${data1[data1.length - 1][0].slice(0, 11)} (${calculateDays(data1)} Days) | ${data1.length} DATA POINTS`
    }

    const option = {
        xAxis: {
            type: 'category'
        },
        yAxis: {
            type: 'value',
            internal: 50,
            name: 'kg/h',
            nameLocation: 'middle',
            nameGap: 50,
            min: Math.round((min - 50) / 50) * 50,
            max: Math.round((max + 50) / 50) * 50,
        },
        series: [
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'blue',
                    borderWidth: 1
                },
                data: data1
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'green',
                    borderWidth: 1
                },
                data: data2
            }
        ],
        dataZoom: [
            {
                type: 'slider',
                xAxisIndex: 0
            },
            {
                type: 'inside',
                xAxisIndex: 0
            }
        ],
        grid: {
            left: 20,
            right: 20,
            top: 30,
            bottom: 110
        },

    };
    return (
        <div className={s.chart__wrapper}>
            <h3 className={s.chart__title}>Plot 5</h3>
            <span className={s.chart_info}>{chartInfo}</span>
            <ReactECharts option={option} className={s.chart} style={{ height: 300 }} />
            <div><span>Y1 - Fuel Flow | TAKEOFF | Raw</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{engines[0].msn}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{engines[1].msn}</span>
            </div>
        </div>
    )
}

export const FuelFlowCruise: React.FC<ChartPropsType> = ({ eng1, eng2, engines }) => {
    const data1: [string, number][] = eng1
        .filter((item: EcmDataType) => item.FPHASE === 'CRUISE')
        .map((item: EcmDataType) => [item.DATE, item.FUEL_FLOW]);

    const data2: [string, number][] = eng2
        .filter((item: EcmDataType) => item.FPHASE === 'CRUISE')
        .map((item: EcmDataType) => [item.DATE, item.FUEL_FLOW]);

    const egt1 = data1.map(item => item ? item[1] : '') as number[];
    const egt2 = data2.map(item => item ? item[1] : '') as number[];

    const egt: number[] = [...egt1, ...egt2]

    const min = Math.min(...egt);
    const max = Math.max(...egt);

    let chartInfo: string = '';

    if (data1.length && data1[0][0].length) {
        chartInfo = `${data1[0][0].slice(0, 11)} -${data1[data1.length - 1][0].slice(0, 11)} (${calculateDays(data1)} Days) | ${data1.length} DATA POINTS`
    }

    const option = {
        xAxis: {
            type: 'category'
        },
        yAxis: {
            type: 'value',
            internal: 50,
            name: 'Y1-kg/h',
            nameLocation: 'middle',
            nameGap: 50,
            min: Math.round((min - 50) / 50) * 50,
            max: Math.round((max + 50) / 50) * 50,
        },
        series: [
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'blue',
                    borderWidth: 1
                },
                data: data1
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'green',
                    borderWidth: 1
                },
                data: data2
            }
        ],
        dataZoom: [
            {
                type: 'slider',
                xAxisIndex: 0
            },
            {
                type: 'inside',
                xAxisIndex: 0
            }
        ],
        grid: {
            left: 20,
            right: 20,
            top: 30,
            bottom: 110
        },

    };
    return (
        <div className={s.chart__wrapper}>
            <h3 className={s.chart__title}>Plot 6</h3>
            <span className={s.chart_info}>{chartInfo}</span>
            <ReactECharts option={option} className={s.chart} style={{ height: 300 }} />
            <div><span>Y1 - Fuel Flow | CRUISE | Raw</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{engines[0].msn}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{engines[1].msn}</span>
            </div>
        </div>
    )
}

export const CoreVibTakeOff: React.FC<ChartPropsType> = ({ eng1, eng2, engines }) => {
    const coreVibFront1: [string, number][] = eng1
        .filter((item: EcmDataType) => item.FPHASE === 'TAKEOFF')
        .map((item: EcmDataType) => [item.DATE, item.CORE_VIB_FRONT]);

    const coreVibRear1: [string, number][] = eng1
        .filter((item: EcmDataType) => item.FPHASE === 'TAKEOFF')
        .map((item: EcmDataType) => [item.DATE, item.CORE_VIB_REAR]);

    const coreVibFront2: [string, number][] = eng2
        .filter((item: EcmDataType) => item.FPHASE === 'TAKEOFF')
        .map((item: EcmDataType) => [item.DATE, item.CORE_VIB_FRONT]);

    const coreVibRear2: [string, number][] = eng2
        .filter((item: EcmDataType) => item.FPHASE === 'TAKEOFF')
        .map((item: EcmDataType) => [item.DATE, item.CORE_VIB_REAR]);

    const cvf1 = coreVibFront1.map(item => item ? item[1] : '') as number[];
    const cvr1 = coreVibRear1.map(item => item ? item[1] : '') as number[];

    const cvf2 = coreVibFront2.map(item => item ? item[1] : '') as number[];
    const cvr2 = coreVibRear2.map(item => item ? item[1] : '') as number[];

    const egt: number[] = [...cvf1, ...cvr1, ...cvf2, ...cvr2]

    const min = Math.min(...egt);
    const max = Math.max(...egt);

    let chartInfo: string = '';

    if (coreVibFront1.length && coreVibFront1[0][0].length) {
        chartInfo = `${coreVibFront1[0][0].slice(0, 11)} -${coreVibFront1[coreVibFront1.length - 1][0].slice(0, 11)} (${calculateDays(coreVibFront1)} Days) | ${coreVibFront1.length} DATA POINTS`
    }

    const option = {
        xAxis: {
            type: 'category'
        },
        yAxis: {
            type: 'value',
            internal: 0.1,
            name: 'Y1-cockpit units',
            nameLocation: 'middle',
            nameGap: 50,
            min: Math.round((min - 0.1) / 0.2) * 0.2,
            max: Math.round((max + 0.1) / 0.2) * 0.2,
        },
        series: [
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'red',
                    borderWidth: 1
                },
                data: coreVibFront1
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'red',
                },
                itemStyle: {
                    color: 'red',
                    borderColor: 'red',
                    borderWidth: 1
                },
                data: movingAverage(coreVibFront1, 3)
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'blue',
                    borderWidth: 1
                },
                data: coreVibRear1
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'blue',
                },
                itemStyle: {
                    color: 'blue',
                    borderColor: 'blue',
                    borderWidth: 1
                },
                data: movingAverage(coreVibRear1, 3)
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'orange',
                    borderWidth: 1
                },
                data: coreVibFront2
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'orange',
                },
                itemStyle: {
                    color: 'orange',
                    borderColor: 'orange',
                    borderWidth: 1
                },
                data: movingAverage(coreVibFront2, 3)
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'green',
                    borderWidth: 1
                },
                data: coreVibRear2
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'green',
                },
                itemStyle: {
                    color: 'green',
                    borderColor: 'green',
                    borderWidth: 1
                },
                data: movingAverage(coreVibRear2, 3)
            },
        ],
        dataZoom: [
            {
                type: 'slider',
                xAxisIndex: 0
            },
            {
                type: 'inside',
                xAxisIndex: 0
            }
        ],
        grid: {
            left: 20,
            right: 20,
            top: 30,
            bottom: 110
        },

    };
    return (
        <div className={s.chart__wrapper}>
            <h3 className={s.chart__title}>Plot 7</h3>
            <span className={s.chart_info}>{chartInfo}</span>
            <ReactECharts option={option} className={s.chart} style={{ height: 300 }} />
            <div><span>Y1 - Core Vibration Rear | TAKEOFF | Raw</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{engines[0].msn}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{engines[1].msn}</span>
            </div>

            <div><span>Y1 - Core Vibration Rear | TAKEOFF | Smoothed</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{engines[0].msn}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{engines[1].msn}</span>
            </div>

            <div><span>Y1 - Core Vibration Forward | TAKEOFF | Raw</span></div>
            <div>
                <span className={s.badge__first_frw}>1</span ><span className={s.engine_first_frw}>{engines[0].msn}</span>
                <span className={s.badge__second_rear}>2</span><span className={s.engine_second_rear}>{engines[1].msn}</span>
            </div>

            <div><span>Y1 - Core Vibration Forward | TAKEOFF | Smoothed</span></div>
            <div>
                <span className={s.badge__first_frw}>1</span ><span className={s.engine_first_frw}>{engines[0].msn}</span>
                <span className={s.badge__second_rear}>2</span><span className={s.engine_second_rear}>{engines[1].msn}</span>
            </div>
        </div>
    )
}

export const CoreVibCruise: React.FC<ChartPropsType> = ({ eng1, eng2, engines }) => {
    const coreVibFront1: [string, number][] = eng1
        .filter((item: EcmDataType) => item.FPHASE === 'CRUISE')
        .map((item: EcmDataType) => [item.DATE, item.CORE_VIB_FRONT]);

    const coreVibRear1: [string, number][] = eng1
        .filter((item: EcmDataType) => item.FPHASE === 'CRUISE')
        .map((item: EcmDataType) => [item.DATE, item.CORE_VIB_REAR]);

    const coreVibFront2: [string, number][] = eng2
        .filter((item: EcmDataType) => item.FPHASE === 'CRUISE')
        .map((item: EcmDataType) => [item.DATE, item.CORE_VIB_FRONT]);

    const coreVibRear2: [string, number][] = eng2
        .filter((item: EcmDataType) => item.FPHASE === 'CRUISE')
        .map((item: EcmDataType) => [item.DATE, item.CORE_VIB_REAR]);

    const cvf1 = coreVibFront1.map(item => item ? item[1] : '') as number[];
    const cvr1 = coreVibRear1.map(item => item ? item[1] : '') as number[];

    const cvf2 = coreVibFront2.map(item => item ? item[1] : '') as number[];
    const cvr2 = coreVibRear2.map(item => item ? item[1] : '') as number[];

    const egt: number[] = [...cvf1, ...cvr1, ...cvf2, ...cvr2]

    const min = Math.min(...egt);
    const max = Math.max(...egt);

    let chartInfo: string = '';

    if (coreVibFront1.length && coreVibFront1[0][0].length) {
        chartInfo = `${coreVibFront1[0][0].slice(0, 11)} -${coreVibFront1[coreVibFront1.length - 1][0].slice(0, 11)} (${calculateDays(coreVibFront1)} Days) | ${coreVibFront1.length} DATA POINTS`
    }

    const option = {
        xAxis: {
            type: 'category'
        },
        yAxis: {
            type: 'value',
            internal: 0.1,
            name: 'Y1-cockpit units',
            nameLocation: 'middle',
            nameGap: 50,
            min: Math.round((min - 0.1) / 0.2) * 0.2,
            max: Math.round((max + 0.1) / 0.2) * 0.2,
        },
        series: [
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'red',
                    borderWidth: 1
                },
                data: coreVibFront1
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'red',
                },
                itemStyle: {
                    color: 'red',
                    borderColor: 'red',
                    borderWidth: 1
                },
                data: movingAverage(coreVibFront1, 3)
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'blue',
                    borderWidth: 1
                },
                data: coreVibRear1
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'blue',
                },
                itemStyle: {
                    color: 'blue',
                    borderColor: 'blue',
                    borderWidth: 1
                },
                data: movingAverage(coreVibRear1, 3)
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'orange',
                    borderWidth: 1
                },
                data: coreVibFront2
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'orange',
                },
                itemStyle: {
                    color: 'orange',
                    borderColor: 'orange',
                    borderWidth: 1
                },
                data: movingAverage(coreVibFront2, 3)
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'green',
                    borderWidth: 1
                },
                data: coreVibRear2
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'green',
                },
                itemStyle: {
                    color: 'green',
                    borderColor: 'green',
                    borderWidth: 1
                },
                data: movingAverage(coreVibRear2, 3)
            },
        ],
        dataZoom: [
            {
                type: 'slider',
                xAxisIndex: 0
            },
            {
                type: 'inside',
                xAxisIndex: 0
            }
        ],
        grid: {
            left: 20,
            right: 20,
            top: 30,
            bottom: 90
        },

    };
    return (
        <div className={s.chart__wrapper}>
            <h3 className={s.chart__title}>Plot 8</h3>
            <span className={s.chart_info}>{chartInfo}</span>
            <ReactECharts option={option} className={s.chart} style={{ height: 300 }} />
            <div><span>Y1 - Core Vibration Rear | CRUISE | Raw</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{engines[0].msn}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{engines[1].msn}</span>
            </div>

            <div><span>Y1 - Core Vibration Rear | CRUISE | Smoothed</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{engines[0].msn}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{engines[1].msn}</span>
            </div>

            <div><span>Y1 - Core Vibration Forward | CRUISE | Raw</span></div>
            <div>
                <span className={s.badge__first_frw}>1</span ><span className={s.engine_first_frw}>{engines[0].msn}</span>
                <span className={s.badge__second_rear}>2</span><span className={s.engine_second_rear}>{engines[1].msn}</span>
            </div>

            <div><span>Y1 - Core Vibration Forward | CRUISE | Smoothed</span></div>
            <div>
                <span className={s.badge__first_frw}>1</span ><span className={s.engine_first_frw}>{engines[0].msn}</span>
                <span className={s.badge__second_rear}>2</span><span className={s.engine_second_rear}>{engines[1].msn}</span>
            </div>
        </div>
    )
}

export const FanVibTakeOff: React.FC<ChartPropsType> = ({ eng1, eng2, engines }) => {
    const coreVibFront1: [string, number][] = eng1
        .filter((item: EcmDataType) => item.FPHASE === 'TAKEOFF')
        .map((item: EcmDataType) => [item.DATE, item.FAN_VIB_FRONT]);

    const coreVibRear1: [string, number][] = eng1
        .filter((item: EcmDataType) => item.FPHASE === 'TAKEOFF')
        .map((item: EcmDataType) => [item.DATE, item.FAN_VIB_REAR]);

    const coreVibFront2: [string, number][] = eng2
        .filter((item: EcmDataType) => item.FPHASE === 'TAKEOFF')
        .map((item: EcmDataType) => [item.DATE, item.FAN_VIB_FRONT]);

    const coreVibRear2: [string, number][] = eng2
        .filter((item: EcmDataType) => item.FPHASE === 'TAKEOFF')
        .map((item: EcmDataType) => [item.DATE, item.FAN_VIB_REAR]);

    const cvf1 = coreVibFront1.map(item => item ? item[1] : '') as number[];
    const cvr1 = coreVibRear1.map(item => item ? item[1] : '') as number[];

    const cvf2 = coreVibFront2.map(item => item ? item[1] : '') as number[];
    const cvr2 = coreVibRear2.map(item => item ? item[1] : '') as number[];

    const egt: number[] = [...cvf1, ...cvr1, ...cvf2, ...cvr2]

    const min = Math.min(...egt);
    const max = Math.max(...egt);

    let chartInfo: string = '';

    if (coreVibFront1.length && coreVibFront1[0][0].length) {
        chartInfo = `${coreVibFront1[0][0].slice(0, 11)} -${coreVibFront1[coreVibFront1.length - 1][0].slice(0, 11)} (${calculateDays(coreVibFront1)} Days) | ${coreVibFront1.length} DATA POINTS`
    }

    const option = {
        xAxis: {
            type: 'category'
        },
        yAxis: {
            type: 'value',
            internal: 0.1,
            name: 'Y1-cockpit units',
            nameLocation: 'middle',
            nameGap: 50,
            min: Math.round((min - 0.1) / 0.2) * 0.2,
            max: Math.round((max + 0.1) / 0.2) * 0.2,
        },
        series: [
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'red',
                    borderWidth: 1
                },
                data: coreVibFront1
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'red',
                },
                itemStyle: {
                    color: 'red',
                    borderColor: 'red',
                    borderWidth: 1
                },
                data: movingAverage(coreVibFront1, 3)
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'blue',
                    borderWidth: 1
                },
                data: coreVibRear1
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'blue',
                },
                itemStyle: {
                    color: 'blue',
                    borderColor: 'blue',
                    borderWidth: 1
                },
                data: movingAverage(coreVibRear1, 3)
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'orange',
                    borderWidth: 1
                },
                data: coreVibFront2
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'orange',
                },
                itemStyle: {
                    color: 'orange',
                    borderColor: 'orange',
                    borderWidth: 1
                },
                data: movingAverage(coreVibFront2, 3)
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'green',
                    borderWidth: 1
                },
                data: coreVibRear2
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'green',
                },
                itemStyle: {
                    color: 'green',
                    borderColor: 'green',
                    borderWidth: 1
                },
                data: movingAverage(coreVibRear2, 3)
            },
        ],
        dataZoom: [
            {
                type: 'slider',
                xAxisIndex: 0
            },
            {
                type: 'inside',
                xAxisIndex: 0
            }
        ],
        grid: {
            left: 20,
            right: 20,
            top: 30,
            bottom: 90
        },

    };
    return (
        <div className={s.chart__wrapper}>
            <h3 className={s.chart__title}>Plot 9</h3>
            <span className={s.chart_info}>{chartInfo}</span>
            <ReactECharts option={option} className={s.chart} style={{ height: 300 }} />
            <div><span>Y1 - Fan Vibration Rear | TAKEOFF | Raw</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{engines[0].msn}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{engines[1].msn}</span>
            </div>

            <div><span>Y1 - Fan Vibration Rear | TAKEOFF | Smoothed</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{engines[0].msn}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{engines[1].msn}</span>
            </div>

            <div><span>Y1 - Fan Vibration Forward | TAKEOFF | Raw</span></div>
            <div>
                <span className={s.badge__first_frw}>1</span ><span className={s.engine_first_frw}>{engines[0].msn}</span>
                <span className={s.badge__second_rear}>2</span><span className={s.engine_second_rear}>{engines[1].msn}</span>
            </div>

            <div><span>Y1 - Fan Vibration Forward | TAKEOFF | Smoothed</span></div>
            <div>
                <span className={s.badge__first_frw}>1</span ><span className={s.engine_first_frw}>{engines[0].msn}</span>
                <span className={s.badge__second_rear}>2</span><span className={s.engine_second_rear}>{engines[1].msn}</span>
            </div>
        </div>
    )
}

export const FanVibCruise: React.FC<ChartPropsType> = ({ eng1, eng2, engines }) => {
    const coreVibFront1: [string, number][] = eng1
        .filter((item: EcmDataType) => item.FPHASE === 'CRUISE')
        .map((item: EcmDataType) => [item.DATE, item.FAN_VIB_FRONT]);

    const coreVibRear1: [string, number][] = eng1
        .filter((item: EcmDataType) => item.FPHASE === 'CRUISE')
        .map((item: EcmDataType) => [item.DATE, item.FAN_VIB_REAR]);

    const coreVibFront2: [string, number][] = eng2
        .filter((item: EcmDataType) => item.FPHASE === 'CRUISE')
        .map((item: EcmDataType) => [item.DATE, item.FAN_VIB_FRONT]);

    const coreVibRear2: [string, number][] = eng2
        .filter((item: EcmDataType) => item.FPHASE === 'CRUISE')
        .map((item: EcmDataType) => [item.DATE, item.FAN_VIB_REAR]);

    const cvf1 = coreVibFront1.map(item => item ? item[1] : '') as number[];
    const cvr1 = coreVibRear1.map(item => item ? item[1] : '') as number[];

    const cvf2 = coreVibFront2.map(item => item ? item[1] : '') as number[];
    const cvr2 = coreVibRear2.map(item => item ? item[1] : '') as number[];

    const egt: number[] = [...cvf1, ...cvr1, ...cvf2, ...cvr2]

    const min = Math.min(...egt);
    const max = Math.max(...egt);

    let chartInfo: string = '';

    if (coreVibFront1.length && coreVibFront1[0][0].length) {
        chartInfo = `${coreVibFront1[0][0].slice(0, 11)} -${coreVibFront1[coreVibFront1.length - 1][0].slice(0, 11)} (${calculateDays(coreVibFront1)} Days) | ${coreVibFront1.length} DATA POINTS`
    }

    const option = {
        xAxis: {
            type: 'category'
        },
        yAxis: {
            type: 'value',
            internal: 0.1,
            name: 'Y1-cockpit units',
            nameLocation: 'middle',
            nameGap: 50,
            min: Math.round((min - 0.1) / 0.2) * 0.2,
            max: Math.round((max + 0.1) / 0.2) * 0.2,
        },
        series: [
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'red',
                    borderWidth: 1
                },
                data: coreVibFront1
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'red',
                },
                itemStyle: {
                    color: 'red',
                    borderColor: 'red',
                    borderWidth: 1
                },
                data: movingAverage(coreVibFront1, 3)
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'blue',
                    borderWidth: 1
                },
                data: coreVibRear1
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'blue',
                },
                itemStyle: {
                    color: 'blue',
                    borderColor: 'blue',
                    borderWidth: 1
                },
                data: movingAverage(coreVibRear1, 3)
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'orange',
                    borderWidth: 1
                },
                data: coreVibFront2
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'orange',
                },
                itemStyle: {
                    color: 'orange',
                    borderColor: 'orange',
                    borderWidth: 1
                },
                data: movingAverage(coreVibFront2, 3)
            },
            {
                type: 'scatter',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    color: 'transparent', // пустая середина
                    borderColor: 'green',
                    borderWidth: 1
                },
                data: coreVibRear2
            },
            {
                type: 'line',
                // smooth: true,
                //showSymbol: false,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: {
                    width: 2,
                    color: 'green',
                },
                itemStyle: {
                    color: 'green',
                    borderColor: 'green',
                    borderWidth: 1
                },
                data: movingAverage(coreVibRear2, 3)
            },
        ],
        dataZoom: [
            {
                type: 'slider',
                xAxisIndex: 0
            },
            {
                type: 'inside',
                xAxisIndex: 0
            }
        ],
        grid: {
            left: 20,
            right: 20,
            top: 30,
            bottom: 90
        },

    };
    return (
        <div className={s.chart__wrapper}>
            <h3 className={s.chart__title}>Plot 10</h3>
            <span className={s.chart_info}>{chartInfo}</span>
            <ReactECharts option={option} className={s.chart} style={{ height: 300 }} />
            <div><span>Y1 - Fan Vibration Rear | CRUISE | Raw</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{engines[0].msn}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{engines[1].msn}</span>
            </div>

            <div><span>Y1 - Fan Vibration Rear | CRUISE | Smoothed</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{engines[0].msn}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{engines[1].msn}</span>
            </div>

            <div><span>Y1 - Fan Vibration Forward | CRUISE | Raw</span></div>
            <div>
                <span className={s.badge__first_frw}>1</span ><span className={s.engine_first_frw}>{engines[0].msn}</span>
                <span className={s.badge__second_rear}>2</span><span className={s.engine_second_rear}>{engines[1].msn}</span>
            </div>

            <div><span>Y1 - Fan Vibration Forward | CRUISE | Smoothed</span></div>
            <div>
                <span className={s.badge__first_frw}>1</span ><span className={s.engine_first_frw}>{engines[0].msn}</span>
                <span className={s.badge__second_rear}>2</span><span className={s.engine_second_rear}>{engines[1].msn}</span>
            </div>
        </div>
    )
}
