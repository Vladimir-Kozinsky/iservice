import React, { useEffect, useState } from "react";
import s from './IService.module.scss'
import { compose } from "@reduxjs/toolkit";
import { Route, Routes, Outlet } from "react-router-dom";
import Header from "../Header/Header";
import { withAuthRedirect } from "../HOC/withAuthRedirect";
import Profile from "./Profile/Profile";
import Footer from "../Footer/Footer";
import SignUp from "../SignUp/SignUp";
import Store from "./Store/Store";
import Tools from "./Tool/Tools";
import Requests from "./Requests/Requests";
import { IAircraftTrack } from "../../store/reducers/storeReducer/storeReducerTypes";
import classNames from "classnames";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/store";
import { clearTracking, trackAircraft } from "../../store/reducers/storeReducer/storeReducer";
import live from './../../assets/img/png/live-icon.png';
import planeIcon from './../../assets/img/png/live-plane.png';


const Iservice: React.FC = () => {
    const flight = useSelector((state: RootState) => state.store.track);

    return (
        <div className={s.container}>
            <div className={s.container__content__back}></div>
            <div className={s.container__content__back2}></div>
            <Header theme="white" />
            <main className={s.main}>
                {/* <nav className={s.nav} >
                    <div className={s.nav_container}> */}
                {/* <NavLink className={s.nav_container_link} to="profile">Profile</NavLink> */}
                {/* <NavLink className={s.nav_container_link} to="/i-service">Dashboard</NavLink> */}
                {/* <div className={s.block}>
                            <NavLink className={({ isActive, isPending }) =>
                                isPending ? "pending" : isActive ? classNames(s.nav_container_link, s.active) : s.nav_container_link
                            } to="aircrafts">Aircrafts</NavLink>
                            <NavLink className={({ isActive, isPending }) =>
                                isPending ? "pending" : isActive ? classNames(s.nav_container_link, s.active) : s.nav_container_link
                            } to="engines">Engines</NavLink>
                            <NavLink className={({ isActive, isPending }) =>
                                isPending ? "pending" : isActive ? classNames(s.nav_container_link, s.active) : s.nav_container_link
                            } to="apus">APUs</NavLink>
                            <NavLink className={({ isActive, isPending }) =>
                                isPending ? "pending" : isActive ? classNames(s.nav_container_link, s.active) : s.nav_container_link
                            } to="gears">Landing Gears</NavLink>
                            <NavLink className={({ isActive, isPending }) =>
                                isPending ? "pending" : isActive ? classNames(s.nav_container_link, s.active) : s.nav_container_link
                            } to="store">Store</NavLink>
                        </div> */}
                {/* </div>
                </nav> */}
                <Outlet />
                {/* <Routes> */}

                {/* <Route path="signup" element={<SignUp />} /> */}
                {/* <Route path="/" element={<Dashboard />} /> */}
                {/* <Route path="aircrafts" element={<Aircrafts />} />
                    <Route path="aircrafts/new-aircraft" element={<NewAircraftForm />} />
                    <Route path="aircraft/:aircraftId" element={<AircraftFile />} />
                    <Route path="aircraft/:aircraftId/legs" element={<Legs />} /> 
                    <Route path="aircraft/:aircraftId/limit" element={<NewLimit />} />
                    <Route path="aircraft/:aircraftId/limit/del" element={<DelLimit />} />
                    <Route path="aircraft/:aircraftId/engine/install" element={<InstallEngine />} />
                    <Route path="aircraft/:aircraftId/engine/remove" element={<RemoveEngine />} />
                    <Route path="aircraft/:aircraftId/apu/install" element={<InstallApu />} />
                    <Route path="aircraft/:aircraftId/apu/remove" element={<RemoveApu />} />
                    <Route path="aircraft/:aircraftId/lg/install" element={<InstallGear />} />
                    <Route path="aircraft/:aircraftId/lg/remove" element={<RemoveGear />} />
                    <Route path="aircraft/:aircraftId/legs/create" element={<NewLeg />} />
                    <Route path="aircraft/:aircraftId/legs/print" element={<PrintLegs />} />

                    <Route path="engines" element={<Engines />} />
                    <Route path="engines/new-engine" element={<NewEngineForm />} />
                    <Route path="engine/:engineId" element={<EngineFile />} />
                    <Route path="engine/:engineId/limit" element={<NewEngineLimit />} />
                    <Route path="engine/:engineId/limit/del" element={<DelEngineLimit />} />
                    <Route path="engine/:engineId/report" element={<PrintEngineReport />} />

                    <Route path="apus" element={<Apus />} />
                    <Route path="apus/new-apu" element={<NewApuForm />} />
                    <Route path="apu/:apuId" element={<ApuFile />} />
                    <Route path="apu/:apuId/limit" element={<NewApuLimit />} />
                    <Route path="apu/:apuId/limit/del" element={<DelApuLimit />} />

                    <Route path="gears" element={<Gears />} />
                    <Route path="gears/new-gear" element={<NewGearForm />} />
                    <Route path="gear/:gearId" element={<GearFile />} />
                    <Route path="gear/:gearId/limit" element={<NewGearLimit />} /> */}
                {/* <Route path="profile" element={<Profile />} />
                    <Route path="/" element={<Store />} />
                    <Route path="requests" element={<Requests />} />
                    <Route path="tools" element={<Tools />} /> */}
                {/* </Routes> */}
            </main>
            <Footer theme="light" />
            {/* {flight.length > 0 && <Flight />} */}
            <Flight />
        </div>
    )
}

export default compose(withAuthRedirect)(Iservice);

type FlightProps = {

}

const Flight: React.FC<FlightProps> = () => {
    const [isStatus, setIsStatus] = useState(false)

    const flight = useSelector((state: RootState) => state.store.track);
    const dispatch = useDispatch<AppDispatch>();


    useEffect(() => {
        dispatch(clearTracking())
    }, []);

    //const activeFlight = trackData[0]?.flight;

    useEffect(() => {

        if (flight.length) return;

        const intervalId = setInterval(() => {
            // Запрашиваем обновление только если пользователь смотрит страницу
            if (document.visibilityState === 'visible') {
                dispatch(trackAircraft()); // передайте нужный аргумент в thunk
            }
        }, 60000); // 60 000 мс = 1 минута

        return () => clearInterval(intervalId); // Очистка при размонтировании или остановке трекинга
    }, [dispatch]);

    return (
        <div className={classNames(s.tracker__wrapper, isStatus ? s.active : '')}>
            {flight.length > 0 && <img className={s.plane__icon} src={planeIcon} alt="icon" />}
            <button className={s.status__btn} onClick={() => isStatus ? setIsStatus(false) : setIsStatus(true)}>
                7Q-ASC
            </button>
            {flight.length > 0
                ? <div className={s.flight__wrapper}>
                    <div className={s.flight}>
                        {flight.length > 0 && <div className={s.aircraft__icon}><img src={live} alt="icon" /></div>}
                        <span className={s.flight__number}>{flight[0]?.flight}</span>
                        <span className={s.route}>{flight[0]?.orig_icao} - {flight[0]?.dest_icao}</span>
                    </div>
                    <div className={s.flight}>
                        <div className={s.flight__item}>
                            <span className={s.flight__item__title}>TYPE</span>
                            <span className={s.flight__type}>{flight[0]?.type}</span>
                        </div>
                        <div className={s.flight__item}>
                            <span className={s.flight__item__title}>REGISTRATION</span>
                            <span className={s.flight__reg}>{flight[0]?.reg}</span>
                        </div>
                        <div className={s.flight__item}>
                            <span className={s.flight__item__title}>SQUAWK</span>
                            <span className={s.flight__alt}>{flight[0]?.squawk}</span>
                        </div>

                    </div>
                    <div className={s.flight}>
                        <div className={s.flight__item}>
                            <span className={s.flight__item__title}>ALTITUDE</span>
                            <span className={s.flight__alt}>{flight[0]?.alt} ft</span>
                        </div>
                        <div className={s.flight__item}>
                            <span className={s.flight__item__title}>SPEED</span>
                            <span className={s.flight__alt}>{flight[0]?.gspeed} kts</span>
                        </div>
                        <div className={s.flight__item}>
                            <span className={s.flight__item__title}>VERTICAL SPEED</span>
                            <span className={s.flight__alt}>{flight[0]?.vspeed} ft/s </span>
                        </div>
                    </div>
                </div>
                : <div className={s.flight__wrapper__inactive}><span>No tracking data</span></div>
            }

        </div >
    )
}