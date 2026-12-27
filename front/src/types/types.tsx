export interface IUser {
    _id: string | null;
    email: string | null;
    firstName: string | null;
    lastName: string | null;
    position: string | null;
    role: string | null;
    isActivated: string | null;
}

export interface IAircraft {
    _id: string;
    type: string;
    msn: string;
    regNum: string;
    manufDate: string;
    typeCert: string;
    code: string;
    mtow: string;
    mzfw: string;
    mlw: string;
    mtw: string;
    fuelCap: string;
    bew: string;
    cg: string;
    initFh: string;
    initFc: string;
    fh: string;
    fc: string;
    engines: string[];
    apu: any;
    legs: ILeg[];
    limits: ILimit[];
    lgs: string[];
}

export interface IEngine {
    _id: string | null;
    type: string | null;
    thrust: string | null;
    msn: string | null;
    manuf: string | null;
    manufDate: string | null;
    position: number | null;
    tsn: string | null;
    csn: string | null;
    overhaulNum?: number | null;
    lastOverhaulDate: string | null;
    tsnAtLastOverhaul: string | null;
    csnAtLastOverhaul: string | null;
    engineHistory: IEngineHistory[];
    limits: ICfm56EngineLimit[];
    ecm: EcmDataType[];
}

interface ILimits {
    _id: string;
    msn: string,
    title: string;
    lastInspDate: string;
    tsnAtLastInsp: string;
    csnAtLastInsp: string;
    nextInspDate: string;
    tsnAtNextInsp: string;
    csnAtNextInsp: string;
}

export interface ILg {
    _id: string;
    pos: string;
    pn: string;
    sn: string;
    tsn: string;
    csn: string;
    lastInspDate: string;
    tsnAtLastInsp: string;
    csnAtLastInsp: string;
    nextInspDate: string;
    tsnAtNextInsp: string;
    csnAtNextInsp: string;
}

export interface IEngineHistory {
    _id: string;
    date: string;
    action: string;
    aircraft: string;
    engine: string;
    position: number;
    aircraftTsn: string;
    aircraftCsn: string;
    engineTsn: string;
    engineCsn: string;
    reason: string
}

export interface ICreateEngineDto {
    type: string;
    thrust: string;
    msn: string;
    manuf: string;
    manufDate: string;
    initFh?: string;
    initFc?: string;
    tsn: string;
    csn: string;
    lastOverhaulDate?: string;
    tsnAtLastOverhaul?: string;
    csnAtLastOverhaul?: string;
}
export interface ICreateApuDto {
    type: string;
    msn: string;
    manuf: string;
    manufDate: string;
    initFh?: string;
    initFc?: string;
    tsn: string;
    csn: string;
    overhaulNum?: number;
    lastOverhaulDate?: string;
    tsnAtLastOverhaul?: string;
    csnAtLastOverhaul?: string;
}

export interface ILimit {
    _id: string;
    title: string;
    lastInspDate: string;
    tsnAtLastInsp: string;
    csnAtLastInsp: string;
    nextInspDate: string;
    tsnAtNextInsp: string;
    csnAtNextInsp: string;

    // dependence: string;
    // threshold: string;
}

export interface ICfm56EngineLimit {
    engCsn: string;
    section: string;
    part: string;
    pn: string;
    sn: string;
    csnA: string;
    csnB: string;
    csnC: string;
    csn2C: string;
    csnLimA: string;
    csnLimB: string;
    csnLimC: string;
    csnLim2C: string;
}


export interface ILeg {
    _id: string;
    aircraft: string;
    engines: ILegEngine[];
    apu: string;
    logNumber: string;
    depDate: string;
    flightNumber: string;
    from: string;
    to: string;
    blockOff: string;
    takeOff: string;
    landing: string;
    blockOn: string;
    flightTime: string;
    blockTime: string;
    fh: string;
    fc: string;
}

export interface IRecognizedFlight {
    logNumber: {
        value: string;
        confidence: number;
    }
    depDate: {
        value: string;
        confidence: number;
    };
    flightNumber: {
        value: string;
        confidence: number;
    };
    from: {
        value: string;
        confidence: number;
    };
    to: {
        value: string;
        confidence: number;
    };
    blockOff: {
        value: string;
        confidence: number;
    };
    takeOff: {
        value: string;
        confidence: number;
    };
    landing: {
        value: string;
        confidence: number;
    };
    blockOn: {
        value: string;
        confidence: number;
    };
}

export interface ILegEngine {
    msn: string | null;
}
export interface ILegGear {
    sn: string | null;
}

export interface IApuHistory {
    _id: string;
    date: string;
    action: string;
    aircraft: string;
    apu: string;
    aircraftTsn: string;
    aircraftCsn: string;
    apuTsn: string;
    apuCsn: string;
    reason: string
}

export interface IApu {
    _id: string;
    type: string;
    msn: string;
    manufDate: string;
    tsn: string;
    csn: string;
    overhaulNum?: number;
    lastOverhaulDate: string;
    tsnAtLastOverhaul: string;
    csnAtLastOverhaul: string;
    apuHistory: IApuHistory[];
    limits: ILimits[];
}

export interface ICreateApuDto {
    type: string;
    msn: string;
    manufDate: string;
    tsn: string;
    csn: string;
    overhaulNum?: number;
    lastOverhaulDate?: string;
    tsnAtLastOverhaul?: string;
    csnAtLastOverhaul?: string;
}

export interface IGear {
    _id: string;
    pos: string;
    pn: string;
    sn: string;
    tsn: string;
    csn: string;
    lastInspDate: string;
    tsnAtLastInsp: string;
    csnAtLastInsp: string;
    nextInspDate: string;
    tsnAtNextInsp: string;
    csnAtNextInsp: string;
    gearHistory: IGearHistory[];
    limits: IGearLimit[];
}

export interface IGearLimit {
    gearTsn: string;
    gearCsn: string;
    item: string;
    part: string;
    pn: string;
    sn: string;
    instDate: string;
    initTsn: string;
    initCsn: string;
    tsn: string;
    csn: string;
    instCsn: string;
    tsnLim: string;
    csnLim: string;
}

export interface ICreateGearDto {
    pos: string,
    pn: string,
    sn: string,
    initFh: string,
    initFc: string,
    tsn: string,
    csn: string,
    lastInspDate: string,
    tsnAtLastInsp: string,
    csnAtLastInsp: string,
    nextInspDate: string,
    tsnAtNextInsp: string,
    csnAtNextInsp: string,
}

export interface IGearHistory {
    date: string;
    action: string;
    aircraft: string;
    gear: string;
    position: string;
    aircraftTsn: string;
    aircraftCsn: string;
    gearTsn: string;
    gearCsn: string;
    reason: string
}

export interface IHistoryUnit {
    date: string;
    aircraft: string;
    wo: string;
    quantity: number;
    remark: string;
}

export interface IUnit {
    _id: string;
    ata: string;
    pn: string;
    altPn: string;
    sn: string;
    type: string;
    desc: string;
    grn: string;
    quantity: number;
    eapack: string;
    location: string;
    rack: string;
    shelf: string;
    condition: string;
    lifelimit: string;
    shelflife: string;
    remarks: string;
    usage: IHistoryUnit[];
}
export interface ITool {
    _id: string;
    pn: string;
    sn: string;
    type: string;
    desc: string;
    quantity: number;
    location: string;
    rack: string;
    shelf: string;
    calibration: string;
    remarks: string;
}

export interface IAddEcmDataDto {
    engines: string[];
    cruise: string;
    takeoff: string;
}

export type EcmDataType = {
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

export interface IGetEcmDataDto {
    engines: string[];
    range: number;
    from?: string;
    to?: string;
}

export type SGEFieldType = "A" | "I";

export interface SGEField {
    name: string;
    type: SGEFieldType;
}

export type SGEValue = string | number | null;

export interface SGERecord {
    AIRID: string;
    FPHASE: string;
    FDATE: string;

    [key: string]: SGEValue;
}

// export interface SGEParseResult {
//   fields: SGEField[];
//   records: SGERecord[];
//   totalRecords: number;
// }
