import { IOrderItemType } from "../../../components/Iservice/Requests/NewPoForm/OrderItemForm/OrderItemForm";
import { ItemType } from "../../../components/Iservice/Requests/NewRequestForm/NewRequestForm";
import { IAircraft, ILeg, ILegEngine, ILegGear, ITool, IUnit } from "../../../types/types";

export interface IRequestState {
    choosedRequest: {
        _id: string | null;
        requestNumber: string | null;
        date: string | null;
        priority: string | null;
        items: ItemType[] | null;
        status: string | null;
        statusHistory: ISatus[] | null;
    },
    requests: IRequest[],
    orders: IOrder[],
    requestsToPrint: IRequest[],
    totalPages: number | null;
    currentPage: number | null;
    totalOrdersPages: number | null;
    currentOrdersPage: number | null;
    errorMessage: string | null;
    successMessage: string | null;
    ordersToPrint: IOrder[];
}

export interface IRequest {
    _id: string;
    requestNumber: string;
    date: string;
    priority: string;
    items: ItemType[];
    status: string;
    statusHistory: ISatus[];
}

export interface IOrder {
    _id: string;
    poNumber: string;
    poDate: string;
    requestNumber: string;
    items: IOrderItemType[]
    poPrice: string;
    customer: string;
    billTo: string;
    supplier: string;
    shipAdress: string;
    status: string;
    fedexNumber: string;
    statusHistory: ISatus[];
    acceptedBy: string;
    acceptedDate: string;
    approvedBy: string;
    approvedDate: string;
    shippmentData: IShipmentData;
}

export interface IApproveRequest {
    requestNumber: string;
    approvedBy: string;
}

export interface IApproveOrderDto {
    poNumber: string;
    approvedBy: string;
}
export interface IAcceptOrderDto {
    poNumber: string;
    acceptedBy: string;
}
export interface ICancelOrderDto {
    poNumber: string;
    canceledBy: string;
}

export interface ICancelRequestDto {
    requestNumber: string;
    canceledBy: string;
}

export interface IUpdateOrderStatusDto {
    poNumber: string;
    status: string;
    remark: string;
    user: string;
    fedexNumber: string;
}

export interface ITrackingNumberDto {
    trackingNumber: string;
    poNumber: string;
}



export interface IRequestRejectResponse {
    statusCode: number;
    message: string;
}

export interface ICreateRequestDto {
    requestNumber: string,
    date: string,
    priority: string,
    items: ItemType[];
    status: string;
    statusHistory: ISatus[];
}

export interface ISatus {
    date: string;
    status: string;
    remark: string;
    user: string;
}

export interface ICreateOrderDto {
    poNumber: string;
    poDate: string;
    requestNumber: string;
    items: IOrderItemType[] | ItemType[]
    poPrice: string;
    customer: string;
    billTo: string;
    supplier: string;
    shipAdress: string;
    status: string;
    statusHistory: ISatus[];
    createdBy: string;
}

export interface IChangeRequestDto {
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

export interface IDeleteRequestDto {
    id: string;
}

export interface IGetRequestsDto {
    page: number;
    requestsAtPage: number;
    statusFilter: string[];
    filterDirection?: string;
    searchText?: string;
}

export interface IGetOrdersDto {
    page: number;
    ordersAtPage: number;
    statusFilter: string[];
    filterDirection?: string;
    searchText?: string;
}

export interface IGetPrintOrdersDto {
    statusFilter: string[];
}


export interface IGetRequestsResponseDto {
    totalPages: number;
    currentPage: number;
    requests: IRequest[];
}

export interface IGetOrdersResponseDto {
    totalPages: number;
    currentPage: number;
    orders: IOrder[];
}

export interface IShipmentData {
    transactionId: string;
    output: {
        completeTrackResults: CompleteTrackResult[];
    };
}

export interface CompleteTrackResult {
    trackingNumber: string;
    trackResults: TrackResult[];
}

export interface TrackResult {
    trackingNumberInfo: TrackingNumberInfo;
    additionalTrackingInfo: AdditionalTrackingInfo;
    shipperInformation: PartyInformation;
    recipientInformation: PartyInformation;
    latestStatusDetail: LatestStatusDetail;
    dateAndTimes: DateAndTime[];
    availableImages: AvailableImage[];
    specialHandlings: SpecialHandling[];
    packageDetails: PackageDetails;
    shipmentDetails: ShipmentDetails;
    scanEvents: ScanEvent[];
}

export interface TrackingNumberInfo {
    trackingNumber: string;
    trackingNumberUniqueId: string;
    carrierCode: string;
}

export interface AdditionalTrackingInfo {
    nickname: string;
    packageIdentifiers: PackageIdentifier[];
    hasAssociatedShipments: boolean;
}

export interface PackageIdentifier {
    type: string;
    values: string[];
    trackingNumberUniqueId: string;
    carrierCode: string;
}

export interface PartyInformation {
    address: Address;
}

export interface Address {
    streetLines?: string[];
    city: string;
    stateOrProvinceCode?: string;
    postalCode?: string;
    countryCode: string;
    residential: boolean;
    countryName: string;
}

export interface LatestStatusDetail {
    code: string;
    derivedCode: string;
    statusByLocale: string;
    description: string;
    scanLocation: Address;
}

export interface DateAndTime {
    type:
    | 'ACTUAL_DELIVERY'
    | 'ACTUAL_PICKUP'
    | 'SHIP'
    | 'ACTUAL_TENDER'
    | 'ESTIMATED_RETURN_TO_STATION'
    | string; // string на случай других статусов от FedEx
    dateTime: string;
}

export interface AvailableImage {
    type: string;
}

export interface SpecialHandling {
    type: string;
    description: string;
    paymentType: string;
}

export interface PackageDetails {
    packagingDescription: {
        type: string;
        description: string;
    };
    sequenceNumber: string;
    count: string;
    weightAndDimensions: {
        weight: Weight[];
        dimensions: Dimension[];
    };
    packageContent: unknown[]; // Можно уточнить тип, если приходят объекты товаров
}

export interface Weight {
    value: string;
    unit: 'KG' | 'LB' | string;
}

export interface Dimension {
    length: number;
    width: number;
    height: number;
    units: 'CM' | 'IN' | string;
}

export interface ShipmentDetails {
    possessionStatus: boolean;
    weight: Weight[];
}

export interface ScanEvent {
    date: string;
    eventType: string;
    eventDescription: string;
    exceptionCode: string;
    exceptionDescription: string;
    scanLocation: Address;
    locationId: string;
    locationType: string;
    derivedStatusCode: string;
    derivedStatus: string;
}

