import { IAircraft, ILeg, ILegEngine, ILegGear, IUnit } from "../../../types/types";

export interface IStoreState {
    choosedUnit: {
        _id: string | null;
        ata: string | null;
        pn: string | null;
        altPn: string | null;
        sn: string | null;
        type: string | null;
        desc: string | null;
        grn: string | null;
        quantity: number | null;
        eapack: string | null;
        location: string | null;
        rack: string | null;
        shelf: string | null;
        condition: string | null;
        lifelimit: string | null;
        shelflife: string | null;
        remarks: string | null;
    },
    units: IUnit[],
    unitsToPrint: IUnit[],
    totalPages: number | null;
    currentPage: number | null;
    errorMessage: string | null;
    successMessage: string | null;
    track: IAircraftTrack[]
}

export interface IAircraftTrack {
    fr24_id: string;
    flight: string | null;
    callsign: string | null;
    lat: number;
    lon: number;
    track: number;
    alt: number;
    gspeed: number;
    vspeed: number;
    squawk: string;
    timestamp: string;
    source: string;
    hex: string | null;
    type: string | null;
    reg: string | null;
    painted_as: string | null;
    operating_as: string | null;
    orig_iata: string | null;
    orig_icao: string | null;
    dest_iata: string | null;
    dest_icao: string | null;
    eta: string | null;
}


export interface IUnitRejectResponse {
    statusCode: number;
    message: string;
}

export interface ICreateUnitDto {
    ata: string;
    pn: string;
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
}

export interface IChangeUnitDto {
    _id: string;
    ata: string;
    pn: string;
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
}

export interface IUsageUnitDto {
    _id: string;
    quantity: number;
    wo: string;
    date: string;
    aircraft: string;
    remark: string;
}

export interface ISplitUnitDto {
    _id: string;
    date: string;
    quantity: number;
    splitQuantity: number;
    splitLocation: string;
    rack: string;
    shelf: string;
    remarks: string;
}

export interface IDeleteUnitDto {
    id: string;
}

export interface IGetUnitsDto {
    page: number;
    unitsAtPage: number;
    locationFilter?: string[];
    //typeFilter?: string[];
    filterDirection?: string;
    searchText?: string;
}

export interface IGetPrintUnitsDto {
    locationFilter?: string[];
    searchText?: string;
}

export interface IGetUnitsResponseDto {
    totalPages: number;
    currentPage: number;
    units: IUnit[];
}

export interface ISplitUnitResponseDto {
    updatedUnit: IUnit;
    newUnit: IUnit;
}
