import React, { useEffect, useState } from "react";
import s from "./Chart.module.scss";
import ReactECharts from 'echarts-for-react';
import { useDispatch } from "react-redux";
import internal from "stream";
import FormSelect from "../../../../../common/Select/Select";
import { IAircraft } from "../../../../../types/types";
import { AppDispatch } from "../../../../../store/store";

const ecm = '7Q-ASC#TAKEOFF#01-Dec-2026 04:40:34#1#1#0#1#1#5740#17.8#180#0.300#92.8#849.0#96.9#3276.7#58#78#0.16#0.18#0.34#0.28#47.1#92.6#860.5#96.0#3276.7#58#72#0.46#0.26#0.40#0.50#46.4'




const parseRecord = (line: string) => {
    const arr = line.split("#");

    const common = {
        aircraft: arr[0],
        FPHASE: arr[1],
        DATE: arr[2],
        ENGINE_BLEED_VALVE_1: +arr[3],
        ENGINE_BLEED_VALVE_2: +arr[4],
        ISOLATION_VALVE: +arr[5],
        ECS_PACK_VALVE_1: +arr[6],
        ECS_PACK_VALVE_2: +arr[7],
        ALTITUDE: +arr[8],
        TOTAL_AIR_TEMPERATURE: +arr[9],
        COMPUTED_AIR_SPEED: +arr[10],
        MACH: +arr[11],
    };

    return {
        eng1: {
            ...common,
            FAN_SPEED: +arr[12],
            EXHAUST_GAS_TEMP: +arr[13],
            CORE_SPEED: +arr[14],
            FUEL_FLOW: +arr[15],
            OIL_PRESSURE: +arr[16],
            OIL_TEMPERATURE: +arr[17],
            FAN_VIB_FRONT: +arr[18],
            FAN_VIB_REAR: +arr[19],
            CORE_VIB_FRONT: +arr[20],
            CORE_VIB_REAR: +arr[21],
            THROTTLE_LEVER_ANGLE: +arr[22],
        },

        eng2: {
            ...common,
            FAN_SPEED: +arr[23],
            EXHAUST_GAS_TEMP: +arr[24],
            CORE_SPEED: +arr[25],
            FUEL_FLOW: +arr[26],
            OIL_PRESSURE: +arr[27],
            OIL_TEMPERATURE: +arr[28],
            FAN_VIB_FRONT: +arr[29],
            FAN_VIB_REAR: +arr[30],
            CORE_VIB_FRONT: +arr[31],
            CORE_VIB_REAR: +arr[32],
            THROTTLE_LEVER_ANGLE: +arr[33],
        },
    };
};

type DataType = {
    aircraft: string;
    FPHASE: string;
    DATE: string;
    ENGINE_BLEED_VALVE_1: number;
    ENGINE_BLEED_VALVE_2: number;
    ISOLATION_VALVE: number;
    ECS_PACK_VALVE_1: number;
    ECS_PACK_VALVE_2: number;
    ALTITUDE: number;
    TOTAL_AIR_TEMPERATURE: number;
    COMPUTED_AIR_SPEED: number;
    MACH: number;
    FAN_SPEED: number;
    EXHAUST_GAS_TEMP: number;
    CORE_SPEED: number;
    FUEL_FLOW: number;
    OIL_PRESSURE: number;
    OIL_TEMPERATURE: number;
    FAN_VIB_FRONT: number;
    FAN_VIB_REAR: number;
    CORE_VIB_FRONT: number;
    CORE_VIB_REAR: number;
    THROTTLE_LEVER_ANGLE: number;
}

const testData1: DataType[] = [
    {
        aircraft: '7Q-ASC',
        FPHASE: 'TAKEOFF',
        DATE: '01-Dec-2026 04:40:34',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 0,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 1,
        ALTITUDE: 5740,
        TOTAL_AIR_TEMPERATURE: 17.8,
        COMPUTED_AIR_SPEED: 180,
        MACH: 0.3,
        FAN_SPEED: 92.8,
        EXHAUST_GAS_TEMP: 849,
        CORE_SPEED: 96.9,
        FUEL_FLOW: 3276.7,
        OIL_PRESSURE: 58,
        OIL_TEMPERATURE: 78,
        FAN_VIB_FRONT: 0.16,
        FAN_VIB_REAR: 0.18,
        CORE_VIB_FRONT: 0.34,
        CORE_VIB_REAR: 0.28,
        THROTTLE_LEVER_ANGLE: 47.1,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'TAKEOFF',
        DATE: '05-Dec-2026 04:50:34',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 0,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 1,
        ALTITUDE: 12000,
        TOTAL_AIR_TEMPERATURE: 12.3,
        COMPUTED_AIR_SPEED: 250,
        MACH: 0.45,
        FAN_SPEED: 95.1,
        EXHAUST_GAS_TEMP: 875,
        CORE_SPEED: 98.2,
        FUEL_FLOW: 3520.4,
        OIL_PRESSURE: 60,
        OIL_TEMPERATURE: 82,
        FAN_VIB_FRONT: 0.18,
        FAN_VIB_REAR: 0.20,
        CORE_VIB_FRONT: 0.36,
        CORE_VIB_REAR: 0.30,
        THROTTLE_LEVER_ANGLE: 52.8,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'CRUISE',
        DATE: '01-Dec-2026 05:20:34',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 0,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 1,
        ALTITUDE: 36000,
        TOTAL_AIR_TEMPERATURE: -42.1,
        COMPUTED_AIR_SPEED: 455,
        MACH: 0.78,
        FAN_SPEED: 89.4,
        EXHAUST_GAS_TEMP: 766,
        CORE_SPEED: 94.5,
        FUEL_FLOW: 2780.2,
        OIL_PRESSURE: 56,
        OIL_TEMPERATURE: 74,
        FAN_VIB_FRONT: 0.10,
        FAN_VIB_REAR: 0.12,
        CORE_VIB_FRONT: 0.20,
        CORE_VIB_REAR: 0.18,
        THROTTLE_LEVER_ANGLE: 43.2,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'CRUISE',
        DATE: '05-Dec-2026 05:50:34',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 0,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 1,
        ALTITUDE: 37000,
        TOTAL_AIR_TEMPERATURE: -45.2,
        COMPUTED_AIR_SPEED: 462,
        MACH: 0.80,
        FAN_SPEED: 88.7,
        EXHAUST_GAS_TEMP: 758,
        CORE_SPEED: 93.8,
        FUEL_FLOW: 2705.1,
        OIL_PRESSURE: 55,
        OIL_TEMPERATURE: 73,
        FAN_VIB_FRONT: 0.11,
        FAN_VIB_REAR: 0.13,
        CORE_VIB_FRONT: 0.21,
        CORE_VIB_REAR: 0.16,
        THROTTLE_LEVER_ANGLE: 42.1,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'TAKEOFF',
        DATE: '04-Dec-2026 06:30:34',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 0,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 1,
        ALTITUDE: 25000,
        TOTAL_AIR_TEMPERATURE: -18.5,
        COMPUTED_AIR_SPEED: 340,
        MACH: 0.62,
        FAN_SPEED: 84.5,
        EXHAUST_GAS_TEMP: 710,
        CORE_SPEED: 90.1,
        FUEL_FLOW: 2450.8,
        OIL_PRESSURE: 54,
        OIL_TEMPERATURE: 70,
        FAN_VIB_FRONT: 0.12,
        FAN_VIB_REAR: 0.12,
        CORE_VIB_FRONT: 0.24,
        CORE_VIB_REAR: 0.20,
        THROTTLE_LEVER_ANGLE: 38.2,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'TAKEOFF',
        DATE: '01-Dec-2026 07:05:34',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 0,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 1,
        ALTITUDE: 6000,
        TOTAL_AIR_TEMPERATURE: 8.4,
        COMPUTED_AIR_SPEED: 220,
        MACH: 0.38,
        FAN_SPEED: 86.3,
        EXHAUST_GAS_TEMP: 780,
        CORE_SPEED: 91.7,
        FUEL_FLOW: 2860.5,
        OIL_PRESSURE: 57,
        OIL_TEMPERATURE: 75,
        FAN_VIB_FRONT: 0.14,
        FAN_VIB_REAR: 0.17,
        CORE_VIB_FRONT: 0.28,
        CORE_VIB_REAR: 0.23,
        THROTTLE_LEVER_ANGLE: 44.9,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'TAKEOFF',
        DATE: '01-Dec-2026 07:20:34',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 0,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 1,
        ALTITUDE: 1200,
        TOTAL_AIR_TEMPERATURE: 22.4,
        COMPUTED_AIR_SPEED: 145,
        MACH: 0.22,
        FAN_SPEED: 87.3,
        EXHAUST_GAS_TEMP: 801.5,
        CORE_SPEED: 92.1,
        FUEL_FLOW: 2950.4,
        OIL_PRESSURE: 57,
        OIL_TEMPERATURE: 76,
        FAN_VIB_FRONT: 0.15,
        FAN_VIB_REAR: 0.17,
        CORE_VIB_FRONT: 0.31,
        CORE_VIB_REAR: 0.25,
        THROTTLE_LEVER_ANGLE: 41.5,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'TAKEOFF',
        DATE: '02-Dec-2026 09:10:15',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 1,
        ECS_PACK_VALVE_1: 0,
        ECS_PACK_VALVE_2: 0,
        ALTITUDE: 4500,
        TOTAL_AIR_TEMPERATURE: 29.1,
        COMPUTED_AIR_SPEED: 175,
        MACH: 0.28,
        FAN_SPEED: 93.8,
        EXHAUST_GAS_TEMP: 858.2,
        CORE_SPEED: 97.1,
        FUEL_FLOW: 3380.4,
        OIL_PRESSURE: 61,
        OIL_TEMPERATURE: 79,
        FAN_VIB_FRONT: 0.21,
        FAN_VIB_REAR: 0.16,
        CORE_VIB_FRONT: 0.39,
        CORE_VIB_REAR: 0.27,
        THROTTLE_LEVER_ANGLE: 49.6,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'CRUISE',
        DATE: '04-Dec-2026 10:25:15',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 1,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 1,
        ALTITUDE: 38000,
        TOTAL_AIR_TEMPERATURE: -48.3,
        COMPUTED_AIR_SPEED: 468,
        MACH: 0.81,
        FAN_SPEED: 88.1,
        EXHAUST_GAS_TEMP: 748.7,
        CORE_SPEED: 93.6,
        FUEL_FLOW: 2650.2,
        OIL_PRESSURE: 55,
        OIL_TEMPERATURE: 71,
        FAN_VIB_FRONT: 0.09,
        FAN_VIB_REAR: 0.11,
        CORE_VIB_FRONT: 0.17,
        CORE_VIB_REAR: 0.15,
        THROTTLE_LEVER_ANGLE: 40.8,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'TAKEOFF',
        DATE: '03-Dec-2026 14:15:50',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 0,
        ISOLATION_VALVE: 1,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 0,
        ALTITUDE: 18000,
        TOTAL_AIR_TEMPERATURE: -2.1,
        COMPUTED_AIR_SPEED: 310,
        MACH: 0.58,
        FAN_SPEED: 82.4,
        EXHAUST_GAS_TEMP: 690.1,
        CORE_SPEED: 88.2,
        FUEL_FLOW: 2215.9,
        OIL_PRESSURE: 53,
        OIL_TEMPERATURE: 68,
        FAN_VIB_FRONT: 0.13,
        FAN_VIB_REAR: 0.15,
        CORE_VIB_FRONT: 0.26,
        CORE_VIB_REAR: 0.22,
        THROTTLE_LEVER_ANGLE: 35.7,
    },
];

const testData2: DataType[] = [
    {
        aircraft: '7Q-ASC',
        FPHASE: 'TAKEOFF',
        DATE: '01-Dec-2026 04:40:34',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 0,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 1,
        ALTITUDE: 5740,
        TOTAL_AIR_TEMPERATURE: 17.8,
        COMPUTED_AIR_SPEED: 180,
        MACH: 0.3,
        FAN_SPEED: 92.8,
        EXHAUST_GAS_TEMP: 860,
        CORE_SPEED: 96.9,
        FUEL_FLOW: 3276.7,
        OIL_PRESSURE: 58,
        OIL_TEMPERATURE: 78,
        FAN_VIB_FRONT: 0.16,
        FAN_VIB_REAR: 0.18,
        CORE_VIB_FRONT: 0.34,
        CORE_VIB_REAR: 0.28,
        THROTTLE_LEVER_ANGLE: 47.1,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'TAKEOFF',
        DATE: '01-Dec-2026 04:50:34',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 0,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 1,
        ALTITUDE: 12000,
        TOTAL_AIR_TEMPERATURE: 12.3,
        COMPUTED_AIR_SPEED: 250,
        MACH: 0.45,
        FAN_SPEED: 95.1,
        EXHAUST_GAS_TEMP: 875,
        CORE_SPEED: 98.2,
        FUEL_FLOW: 3520.4,
        OIL_PRESSURE: 60,
        OIL_TEMPERATURE: 82,
        FAN_VIB_FRONT: 0.18,
        FAN_VIB_REAR: 0.20,
        CORE_VIB_FRONT: 0.36,
        CORE_VIB_REAR: 0.30,
        THROTTLE_LEVER_ANGLE: 52.8,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'CRUISE',
        DATE: '01-Dec-2026 05:20:34',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 0,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 1,
        ALTITUDE: 36000,
        TOTAL_AIR_TEMPERATURE: -42.1,
        COMPUTED_AIR_SPEED: 455,
        MACH: 0.78,
        FAN_SPEED: 89.4,
        EXHAUST_GAS_TEMP: 766,
        CORE_SPEED: 94.5,
        FUEL_FLOW: 2780.2,
        OIL_PRESSURE: 56,
        OIL_TEMPERATURE: 74,
        FAN_VIB_FRONT: 0.30,
        FAN_VIB_REAR: 0.22,
        CORE_VIB_FRONT: 0.10,
        CORE_VIB_REAR: 0.28,
        THROTTLE_LEVER_ANGLE: 43.2,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'CRUISE',
        DATE: '01-Dec-2026 05:50:34',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 0,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 1,
        ALTITUDE: 37000,
        TOTAL_AIR_TEMPERATURE: -45.2,
        COMPUTED_AIR_SPEED: 462,
        MACH: 0.80,
        FAN_SPEED: 88.7,
        EXHAUST_GAS_TEMP: 758,
        CORE_SPEED: 93.8,
        FUEL_FLOW: 2705.1,
        OIL_PRESSURE: 55,
        OIL_TEMPERATURE: 73,
        FAN_VIB_FRONT: 0.11,
        FAN_VIB_REAR: 0.13,
        CORE_VIB_FRONT: 0.21,
        CORE_VIB_REAR: 0.16,
        THROTTLE_LEVER_ANGLE: 42.1,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'TAKEOFF',
        DATE: '01-Dec-2026 06:30:34',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 0,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 1,
        ALTITUDE: 25000,
        TOTAL_AIR_TEMPERATURE: -18.5,
        COMPUTED_AIR_SPEED: 340,
        MACH: 0.62,
        FAN_SPEED: 84.5,
        EXHAUST_GAS_TEMP: 710,
        CORE_SPEED: 90.1,
        FUEL_FLOW: 2450.8,
        OIL_PRESSURE: 54,
        OIL_TEMPERATURE: 70,
        FAN_VIB_FRONT: 0.12,
        FAN_VIB_REAR: 0.12,
        CORE_VIB_FRONT: 0.24,
        CORE_VIB_REAR: 0.20,
        THROTTLE_LEVER_ANGLE: 38.2,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'TAKEOFF',
        DATE: '01-Dec-2026 07:05:34',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 0,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 1,
        ALTITUDE: 6000,
        TOTAL_AIR_TEMPERATURE: 8.4,
        COMPUTED_AIR_SPEED: 220,
        MACH: 0.38,
        FAN_SPEED: 86.3,
        EXHAUST_GAS_TEMP: 780,
        CORE_SPEED: 91.7,
        FUEL_FLOW: 2860.5,
        OIL_PRESSURE: 57,
        OIL_TEMPERATURE: 75,
        FAN_VIB_FRONT: 0.14,
        FAN_VIB_REAR: 0.17,
        CORE_VIB_FRONT: 0.28,
        CORE_VIB_REAR: 0.23,
        THROTTLE_LEVER_ANGLE: 44.9,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'TAKEOFF',
        DATE: '01-Dec-2026 07:20:34',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 0,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 1,
        ALTITUDE: 1200,
        TOTAL_AIR_TEMPERATURE: 22.4,
        COMPUTED_AIR_SPEED: 145,
        MACH: 0.22,
        FAN_SPEED: 87.3,
        EXHAUST_GAS_TEMP: 801.5,
        CORE_SPEED: 92.1,
        FUEL_FLOW: 2950.4,
        OIL_PRESSURE: 57,
        OIL_TEMPERATURE: 76,
        FAN_VIB_FRONT: 0.15,
        FAN_VIB_REAR: 0.17,
        CORE_VIB_FRONT: 0.31,
        CORE_VIB_REAR: 0.25,
        THROTTLE_LEVER_ANGLE: 41.5,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'TAKEOFF',
        DATE: '02-Dec-2026 09:10:15',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 1,
        ECS_PACK_VALVE_1: 0,
        ECS_PACK_VALVE_2: 0,
        ALTITUDE: 4500,
        TOTAL_AIR_TEMPERATURE: 29.1,
        COMPUTED_AIR_SPEED: 175,
        MACH: 0.28,
        FAN_SPEED: 93.8,
        EXHAUST_GAS_TEMP: 858.2,
        CORE_SPEED: 97.1,
        FUEL_FLOW: 3380.4,
        OIL_PRESSURE: 61,
        OIL_TEMPERATURE: 79,
        FAN_VIB_FRONT: 0.21,
        FAN_VIB_REAR: 0.16,
        CORE_VIB_FRONT: 0.39,
        CORE_VIB_REAR: 0.27,
        THROTTLE_LEVER_ANGLE: 49.6,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'CRUISE',
        DATE: '02-Dec-2026 10:25:15',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 1,
        ISOLATION_VALVE: 1,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 1,
        ALTITUDE: 38000,
        TOTAL_AIR_TEMPERATURE: -48.3,
        COMPUTED_AIR_SPEED: 468,
        MACH: 0.81,
        FAN_SPEED: 88.1,
        EXHAUST_GAS_TEMP: 748.7,
        CORE_SPEED: 93.6,
        FUEL_FLOW: 2650.2,
        OIL_PRESSURE: 55,
        OIL_TEMPERATURE: 71,
        FAN_VIB_FRONT: 0.09,
        FAN_VIB_REAR: 0.11,
        CORE_VIB_FRONT: 0.17,
        CORE_VIB_REAR: 0.15,
        THROTTLE_LEVER_ANGLE: 40.8,
    },
    {
        aircraft: '7Q-ASC',
        FPHASE: 'TAKEOFF',
        DATE: '03-Dec-2026 14:15:50',
        ENGINE_BLEED_VALVE_1: 1,
        ENGINE_BLEED_VALVE_2: 0,
        ISOLATION_VALVE: 1,
        ECS_PACK_VALVE_1: 1,
        ECS_PACK_VALVE_2: 0,
        ALTITUDE: 18000,
        TOTAL_AIR_TEMPERATURE: -2.1,
        COMPUTED_AIR_SPEED: 310,
        MACH: 0.58,
        FAN_SPEED: 82.4,
        EXHAUST_GAS_TEMP: 690.1,
        CORE_SPEED: 88.2,
        FUEL_FLOW: 2215.9,
        OIL_PRESSURE: 53,
        OIL_TEMPERATURE: 68,
        FAN_VIB_FRONT: 0.13,
        FAN_VIB_REAR: 0.15,
        CORE_VIB_FRONT: 0.26,
        CORE_VIB_REAR: 0.22,
        THROTTLE_LEVER_ANGLE: 35.7,
    },
];




const option = {
    xAxis: {
        type: 'category'
    },
    yAxis: {
        type: 'value',
        name: 'Y1-deg C',
        nameLocation: 'middle',
        nameGap: 50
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
            data: [
                ['2024-01-01', 810],
                ['2024-01-02', 790],
                ['2024-01-03', 790],
                ['2024-01-03', 790],
                ['2024-01-04', 790],
                ['2024-01-04', 890],
                ['2024-01-05', 790],
                ['2024-01-05', 790],
                ['2024-01-06', 790],
                ['2024-01-06', 760],
                ['2024-01-06', 790],
                ['2024-01-06', 780],
                ['2024-01-06', 770],
            ]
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
            data: [
                ['2024-01-01', 820],
                ['2024-01-02', 805],
                ['2024-01-05', 890],
                ['2024-01-05', 690],
                ['2024-01-06', 590],
                ['2024-01-06', 460],
                ['2024-01-06', 790],
                ['2024-01-06', 780],
                ['2024-01-06', 770],
            ]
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
        bottom: 90
    },

};


const aircraft: IAircraft = {
    _id: "",
    type: '737-31B',
    msn: "27520",
    regNum: "7Q-ASC",
    manufDate: "",
    typeCert: "",
    code: "",
    mtow: "",
    mzfw: "",
    mlw: "",
    mtw: "",
    fuelCap: "",
    bew: "",
    cg: "",
    initFh: "",
    initFc: "",
    fh: "",
    fc: "",
    engines: ['897621', '897622'],
    apu: undefined,
    legs: [],
    limits: [],
    lgs: []
}


const Chart: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const [selectOption, setSelectOptions] = useState<string | null>(null);

    const options = [
        { value: '30', label: '30 days' },
        { value: '60', label: '60 days' },
        { value: '181', label: '181 days' },
        { value: '365', label: '365 days' },
    ]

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
                    <span className={s.value}>#1 {aircraft.engines[0]}, #2 {aircraft.engines[1]}</span>
                </div>
            </div>
            <div className={s.select__wrapper}>
                <FormSelect options={options} onChange={() => 'dispatch()'}
                    customStyles={''} error={'failue'} setSelectedOption={setSelectOptions} defaultValue={{ value: '60', label: '60 days' }} errorMessage={'error'} />
            </div>

            <EgtTakeOff eng1={testData1} eng2={testData2} />
            <EgtCruise eng1={testData1} eng2={testData2} />
            <FuelFlowTakeOff eng1={testData1} eng2={testData2} />
            <FuelFlowCruise eng1={testData1} eng2={testData2} />
            <CoreVibTakeOff eng1={testData1} eng2={testData2} />
            <CoreVibCruise eng1={testData1} eng2={testData2} />
        </div>
    )
}

export default Chart;

type ChartPropsType = {
    eng1: DataType[];
    eng2: DataType[];
}

export const EgtTakeOff: React.FC<ChartPropsType> = ({ eng1, eng2 }) => {
    const data1: [string, number][] = eng1
        .filter((item: DataType) => item.FPHASE === 'TAKEOFF')
        .map((item: DataType) => [item.DATE, item.EXHAUST_GAS_TEMP]);

    const data2: [string, number][] = eng2
        .filter((item: DataType) => item.FPHASE === 'TAKEOFF')
        .map((item: DataType) => [item.DATE, item.EXHAUST_GAS_TEMP]);

    const egt1 = data1.map(item => item ? item[1] : '') as number[];
    const egt2 = data2.map(item => item ? item[1] : '') as number[];

    const egt: number[] = [...egt1, ...egt2]

    const min = Math.min(...egt);
    const max = Math.max(...egt);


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
            bottom: 90
        },

    };
    return (
        <div className={s.chart__wrapper}>
            <h3 className={s.chart__title}>Plot 1</h3>
            <ReactECharts option={option} className={s.chart} style={{ height: 300 }} />
            <div><span>Y1 - Exhaust Gas Temperature | TAKEOFF | Raw</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{aircraft.engines[0]}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{aircraft.engines[1]}</span>
            </div>
        </div>
    )
}

export const EgtCruise: React.FC<ChartPropsType> = ({ eng1, eng2 }) => {
    const data1: [string, number][] = eng1
        .filter((item: DataType) => item.FPHASE === 'CRUISE')
        .map((item: DataType) => [item.DATE, item.EXHAUST_GAS_TEMP]);

    const data2: [string, number][] = eng2
        .filter((item: DataType) => item.FPHASE === 'CRUISE')
        .map((item: DataType) => [item.DATE, item.EXHAUST_GAS_TEMP]);

    const egt1 = data1.map(item => item ? item[1] : '') as number[];
    const egt2 = data2.map(item => item ? item[1] : '') as number[];

    const egt: number[] = [...egt1, ...egt2]

    const min = Math.min(...egt);
    const max = Math.max(...egt);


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
            bottom: 90
        },

    };
    return (
        <div className={s.chart__wrapper}>
            <h3 className={s.chart__title}>Plot 2</h3>
            <ReactECharts option={option} className={s.chart} style={{ height: 300 }} />
            <div><span>Y1 - Exhaust Gas Temperature | CRUISE | Raw</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{aircraft.engines[0]}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{aircraft.engines[1]}</span>
            </div>
        </div>
    )
}

export const FuelFlowTakeOff: React.FC<ChartPropsType> = ({ eng1, eng2 }) => {
    const data1: [string, number][] = eng1
        .filter((item: DataType) => item.FPHASE === 'TAKEOFF')
        .map((item: DataType) => [item.DATE, item.FUEL_FLOW]);

    const data2: [string, number][] = eng2
        .filter((item: DataType) => item.FPHASE === 'TAKEOFF')
        .map((item: DataType) => [item.DATE, item.FUEL_FLOW]);

    const egt1 = data1.map(item => item ? item[1] : '') as number[];
    const egt2 = data2.map(item => item ? item[1] : '') as number[];

    const egt: number[] = [...egt1, ...egt2]

    const min = Math.min(...egt);
    const max = Math.max(...egt);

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
            bottom: 90
        },

    };
    return (
        <div className={s.chart__wrapper}>
            <h3 className={s.chart__title}>Plot 3</h3>
            <ReactECharts option={option} className={s.chart} style={{ height: 300 }} />
            <div><span>Y1 - Fuel Flow | TAKEOFF | Raw</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{aircraft.engines[0]}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{aircraft.engines[1]}</span>
            </div>
        </div>
    )
}

export const FuelFlowCruise: React.FC<ChartPropsType> = ({ eng1, eng2 }) => {
    const data1: [string, number][] = eng1
        .filter((item: DataType) => item.FPHASE === 'CRUISE')
        .map((item: DataType) => [item.DATE, item.FUEL_FLOW]);

    const data2: [string, number][] = eng2
        .filter((item: DataType) => item.FPHASE === 'CRUISE')
        .map((item: DataType) => [item.DATE, item.FUEL_FLOW]);

    const egt1 = data1.map(item => item ? item[1] : '') as number[];
    const egt2 = data2.map(item => item ? item[1] : '') as number[];

    const egt: number[] = [...egt1, ...egt2]

    const min = Math.min(...egt);
    const max = Math.max(...egt);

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
            bottom: 90
        },

    };
    return (
        <div className={s.chart__wrapper}>
            <h3 className={s.chart__title}>Plot 4</h3>
            <ReactECharts option={option} className={s.chart} style={{ height: 300 }} />
            <div><span>Y1 - Fuel Flow | CRUISE | Raw</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{aircraft.engines[0]}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{aircraft.engines[1]}</span>
            </div>
        </div>
    )
}

export const CoreVibTakeOff: React.FC<ChartPropsType> = ({ eng1, eng2 }) => {
    const coreVibFront1: [string, number][] = eng1
        .filter((item: DataType) => item.FPHASE === 'TAKEOFF')
        .map((item: DataType) => [item.DATE, item.CORE_VIB_FRONT]);

    const coreVibRear1: [string, number][] = eng1
        .filter((item: DataType) => item.FPHASE === 'TAKEOFF')
        .map((item: DataType) => [item.DATE, item.CORE_VIB_REAR]);

    const coreVibFront2: [string, number][] = eng2
        .filter((item: DataType) => item.FPHASE === 'TAKEOFF')
        .map((item: DataType) => [item.DATE, item.CORE_VIB_FRONT]);

    const coreVibRear2: [string, number][] = eng2
        .filter((item: DataType) => item.FPHASE === 'TAKEOFF')
        .map((item: DataType) => [item.DATE, item.CORE_VIB_REAR]);

    const cvf1 = coreVibFront1.map(item => item ? item[1] : '') as number[];
    const cvr1 = coreVibRear1.map(item => item ? item[1] : '') as number[];

    const cvf2 = coreVibFront2.map(item => item ? item[1] : '') as number[];
    const cvr2 = coreVibRear2.map(item => item ? item[1] : '') as number[];

    const egt: number[] = [...cvf1, ...cvr1, ...cvf2, ...cvr2]

    const min = Math.min(...egt);
    const max = Math.max(...egt);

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
                showSymbol: false,
                lineStyle: {
                    width: 2,
                    color: 'red',
                },
                data: coreVibFront1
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
                showSymbol: false,
                lineStyle: {
                    width: 2,
                    color: 'blue',
                },
                data: coreVibRear1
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
              //  smooth: true,
                showSymbol: false,
                lineStyle: {
                    width: 2,
                    color: 'orange',
                },
                data: coreVibFront2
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
                showSymbol: false,
                lineStyle: {
                    width: 2,
                    color: 'green',
                },
                data: coreVibRear2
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
            <h3 className={s.chart__title}>Plot 5</h3>
            <ReactECharts option={option} className={s.chart} style={{ height: 300 }} />
            <div><span>Y1 - Core Vibration Rear | TAKEOFF | Raw</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{aircraft.engines[0]}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{aircraft.engines[1]}</span>
            </div>

            <div><span>Y1 - Core Vibration Rear | TAKEOFF | Smoothed</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{aircraft.engines[0]}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{aircraft.engines[1]}</span>
            </div>

            <div><span>Y1 - Core Vibration Forward | TAKEOFF | Raw</span></div>
            <div>
                <span className={s.badge__first_frw}>1</span ><span className={s.engine_first_frw}>{aircraft.engines[0]}</span>
                <span className={s.badge__second_rear}>2</span><span className={s.engine_second_rear}>{aircraft.engines[1]}</span>
            </div>

            <div><span>Y1 - Core Vibration Forward | TAKEOFF | Smoothed</span></div>
            <div>
                <span className={s.badge__first_frw}>1</span ><span className={s.engine_first_frw}>{aircraft.engines[0]}</span>
                <span className={s.badge__second_rear}>2</span><span className={s.engine_second_rear}>{aircraft.engines[1]}</span>
            </div>
        </div>
    )
}

export const CoreVibCruise: React.FC<ChartPropsType> = ({ eng1, eng2 }) => {
    const coreVibFront1: [string, number][] = eng1
        .filter((item: DataType) => item.FPHASE === 'CRUISE')
        .map((item: DataType) => [item.DATE, item.CORE_VIB_FRONT]);

    const coreVibRear1: [string, number][] = eng1
        .filter((item: DataType) => item.FPHASE === 'CRUISE')
        .map((item: DataType) => [item.DATE, item.CORE_VIB_REAR]);

    const coreVibFront2: [string, number][] = eng2
        .filter((item: DataType) => item.FPHASE === 'CRUISE')
        .map((item: DataType) => [item.DATE, item.CORE_VIB_FRONT]);

    const coreVibRear2: [string, number][] = eng2
        .filter((item: DataType) => item.FPHASE === 'CRUISE')
        .map((item: DataType) => [item.DATE, item.CORE_VIB_REAR]);

    const cvf1 = coreVibFront1.map(item => item ? item[1] : '') as number[];
    const cvr1 = coreVibRear1.map(item => item ? item[1] : '') as number[];

    const cvf2 = coreVibFront2.map(item => item ? item[1] : '') as number[];
    const cvr2 = coreVibRear2.map(item => item ? item[1] : '') as number[];

    const egt: number[] = [...cvf1, ...cvr1, ...cvf2, ...cvr2]

    const min = Math.min(...egt);
    const max = Math.max(...egt);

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
                smooth: true,
                showSymbol: false,
                lineStyle: {
                    width: 2,
                    color: 'red',
                },
                data: coreVibFront1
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
                smooth: true,
                showSymbol: false,
                lineStyle: {
                    width: 2,
                    color: 'blue',
                },
                data: coreVibRear1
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
                smooth: true,
                showSymbol: false,
                lineStyle: {
                    width: 2,
                    color: 'orange',
                },
                data: coreVibFront2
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
                smooth: true,
                showSymbol: false,
                lineStyle: {
                    width: 2,
                    color: 'green',
                },
                data: coreVibRear2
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
            <h3 className={s.chart__title}>Plot 6</h3>
            <ReactECharts option={option} className={s.chart} style={{ height: 300 }} />
            <div><span>Y1 - Core Vibration Rear | CRUISE | Raw</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{aircraft.engines[0]}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{aircraft.engines[1]}</span>
            </div>

            <div><span>Y1 - Core Vibration Rear | CRUISE | Smoothed</span></div>
            <div>
                <span className={s.badge__first}>1</span ><span className={s.engine_first}>{aircraft.engines[0]}</span>
                <span className={s.badge__second}>2</span><span className={s.engine_second}>{aircraft.engines[1]}</span>
            </div>

            <div><span>Y1 - Core Vibration Forward | CRUISE | Raw</span></div>
            <div>
                <span className={s.badge__first_frw}>1</span ><span className={s.engine_first_frw}>{aircraft.engines[0]}</span>
                <span className={s.badge__second_rear}>2</span><span className={s.engine_second_rear}>{aircraft.engines[1]}</span>
            </div>

            <div><span>Y1 - Core Vibration Forward | CRUISE | Smoothed</span></div>
            <div>
                <span className={s.badge__first_frw}>1</span ><span className={s.engine_first_frw}>{aircraft.engines[0]}</span>
                <span className={s.badge__second_rear}>2</span><span className={s.engine_second_rear}>{aircraft.engines[1]}</span>
            </div>
        </div>
    )
}


