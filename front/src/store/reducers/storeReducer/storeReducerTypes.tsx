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
    hex: string;
    reg_number: string;
    flag: string;
    lat: number;
    lng: number;
    alt: number;
    dir: number;
    speed: number;
    v_speed: number;
    flight_number: string;
    flight_icao: string;
    flight_iata: string;
    dep_icao: string;
    dep_iata: string;
    arr_icao: string;
    arr_iata: string;
    airline_icao: string;
    airline_iata: string;
    aircraft_icao: string;
    updated: number;
    status: string;
    type: string;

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
