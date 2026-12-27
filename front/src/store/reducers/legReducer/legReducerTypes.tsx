import { IAircraft, ILeg, ILegEngine, ILegGear, IRecognizedFlight } from "../../../types/types";

export interface ILegState {
    choosedLeg: {
        _id: string | null;
        aircraft: string | null;
        engines: ILegEngine[] | null;
        apu: string | null;
        logNumber: string | null;
        depDate: string | null;
        flightNumber: string | null;
        from: string | null;
        to: string | null;
        blockOff: string | null;
        takeOff: string | null;
        landing: string | null;
        blockOn: string | null;
        flightTime: string | null;
        blockTime: string | null;
        fh: string | null;
        fc: string | null;
    },
    legs: ILeg[],
    printLegs: ILeg[],
    totalPages: number | null;
    currentPage: number | null;
    errorMessage: string | null;
    successMessage: string | null;
    recognizedFlight: IRecognizedFlight | null;
}


export interface ILegRejectResponse {
    statusCode: number;
    message: string;
}

export interface ICreateLegDto {
    aircraft: string;
    engines: ILegEngine[];
    gears: ILegGear[];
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

export interface IGetLegsDto {
    aircraft: string;
    from: string;
    to: string;
    page: number;
}

export interface IGetPrintLegsDto {
    aircraft: string;
    from: string;
    to: string;
}

export interface IGetLegsResponseDto {
    totalPages: number;
    currentPage: number;
    legs: ILeg[];
}

