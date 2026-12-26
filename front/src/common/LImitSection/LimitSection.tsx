import React from "react";
import { IApu, IEngine, IGear, ILimit } from "../../types/types";
import s from "./LimitSection.module.scss";
import { subtractDatesFromNow, subtractFC, subtractFH } from "../../utils/utils";
import Cfm56LimitSection from "../../components/Iservice/Engines/EngineFile/LImitSection/Cfm56LimitSection";

type LimitSectionProps = {
    engine: IEngine;
}

const LimitSection: React.FC<LimitSectionProps> = ({ engine }) => {


    return (
        <Cfm56LimitSection engine={engine} />
    )
}

export default LimitSection;