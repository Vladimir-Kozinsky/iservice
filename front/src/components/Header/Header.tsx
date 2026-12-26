import { useDispatch, useSelector } from 'react-redux';
import s from './Header.module.scss';
import { AppDispatch, RootState } from '../../store/store';
import Button from '../../common/buttons/Button';
import logo from './../../assets/img/png/logo.png'
import avatar from './../../assets/img/png/avatar.png';

import { signOut } from '../../store/reducers/authReducer/authReducer';
import { NavLink } from 'react-router-dom';
import classNames from 'classnames';
import { memo, useEffect, useState } from 'react';
import { clearTracking, trackAircraft } from '../../store/reducers/storeReducer/storeReducer';
import { IAircraftTrack } from '../../store/reducers/storeReducer/storeReducerTypes';
import Switch from "react-switch"

type HeaderProps = {
    theme?: string
}

const Header = ({ theme }: HeaderProps) => {
    const [isMenu, setIsMenu] = useState(false)
    const user = useSelector((state: RootState) => state.auth.user);
    // const trackData = useSelector((state: RootState) => state.store.track);
    const dispatch = useDispatch<AppDispatch>();
    const [checked, setChecked] = useState(false);
    const [trackLiveAircraft, setTrackLiveAircraft] = useState(false);

    const logout = () => {
        dispatch(signOut());
    }
    const color = theme === "white" ? "white" : "white__dark"
    const handleChange = (nextChecked: boolean) => {
        setChecked(nextChecked)
        setTrackLiveAircraft(nextChecked);

        if (nextChecked) {
            dispatch(trackAircraft());
        } else {
            dispatch(clearTracking())
        }
    };
    const track = () => {

    }

    // useEffect(() => {
    //     dispatch(clearTracking())
    // }, []);

    // const activeFlight = trackData[0]?.flight;

    // useEffect(() => {

    //     if (!trackLiveAircraft) return;

    //     const intervalId = setInterval(() => {
    //         // Запрашиваем обновление только если пользователь смотрит страницу
    //         if (document.visibilityState === 'visible') {
    //             dispatch(trackAircraft()); // передайте нужный аргумент в thunk
    //         }
    //     }, 60000); // 60 000 мс = 1 минута

    //     return () => clearInterval(intervalId); // Очистка при размонтировании или остановке трекинга
    // }, [dispatch]);

    return (
        <div className={s.header}>
            <div className={s.header_container} >
                <div className={s.header__logo}>
                    <img src={logo} alt='logo' />
                    <h2 className={s.header__logo__title} >I-Service</h2>
                </div>

                <div className={s.nav__wrapper} >
                    <nav className={classNames(s.headerMain__nav, isMenu && s.active)}>
                        <ul>
                            <li><NavLink className={classNames(s.headerMain__nav__link, s.headerMain__nav__profile)} to="/i-service/profile">Profile</NavLink></li>
                            <li><NavLink className={s.headerMain__nav__link} to="/i-service/">Store</NavLink></li>
                            <li><NavLink className={s.headerMain__nav__link} to="/i-service/tools">Tools</NavLink></li>
                            <li><NavLink className={s.headerMain__nav__link} to="/i-service/requests">Requests</NavLink></li>
                            <li><NavLink className={s.headerMain__nav__link} to="/i-service/aircrafts">Aircrafts</NavLink></li>
                            <li><NavLink className={s.headerMain__nav__link} to="/i-service/engines">Engines</NavLink></li>
                            <li><NavLink className={s.headerMain__nav__link} to="/i-service/apus">APUs</NavLink></li>
                            <li><NavLink className={s.headerMain__nav__link} to="/i-service/gears">Gears</NavLink></li>
                            <li> <Button text='Log Out' color={color} btnType='button' handler={logout} /></li>
                        </ul>
                    </nav>
                    <div className={classNames(s.burger__icon, isMenu && s.active)} onClick={isMenu ? () => setIsMenu(false) : () => setIsMenu(true)} >
                        <span className={classNames(s.burger__icon__line, s.first)} ></span>
                        <span className={classNames(s.burger__icon__line, s.second)} ></span>
                        <span className={classNames(s.burger__icon__line, s.third)} ></span>
                    </div>
                </div>


                {/* <Flight flight={trackData} /> */}
                <div className={s.switch__container}>
                    <div>Fleet</div>
                    <div>
                        <Switch
                            //className={s.headerMain__switch__label}
                            onChange={handleChange}
                            checked={checked}
                            height={8}
                            width={26}
                            handleDiameter={15}
                            uncheckedIcon={false}
                            checkedIcon={false}
                            offHandleColor={'#888'}
                            onHandleColor={'#305b9b'} // '#888'
                            offColor={'#888'}
                            onColor={'#638dca'}
                        />
                    </div>

                </div>


                <div className={s.profile__wrapper}>
                    <NavLink className={s.link} to="/i-service/profile">
                        <div className={s.link__imgWrap}  >
                            <img src={avatar} alt="user-avatar" />
                        </div>
                        <span>{`${user.firstName} ${user.lastName}`}</span>
                    </NavLink>
                    <Button text='Log Out' color={color} btnType='button' handler={logout} />

                </div>


            </div>
        </div>
    )
}

export default memo(Header);

// type FlightProps = {
//     flight: IAircraftTrack[]
// }

// const Flight: React.FC<FlightProps> = ({ flight }) => {
//     const [isStatus, setIsStatus] = useState(false)


//     return (
//         <div className={classNames(s.tracker__wrapper, isStatus ? s.active : '')}>
//             <button className={s.status__btn} onClick={() => isStatus ? setIsStatus(false) : setIsStatus(true)}>
//                 7Q-ASC
//             </button>
//             <div className={s.flight__wrapper}>
//                 <div className={s.flight}>
//                     <div className={s.aircraft__icon}><img src={live} alt="icon" /></div>
//                     <span className={s.flight__number}>{flight[0]?.flight}</span>
//                     <span className={s.route}>{flight[0]?.orig_icao} - {flight[0]?.dest_icao}</span>
//                 </div>
//                 <div className={s.flight}>
//                     <span className={s.flight__reg}>{flight[0]?.type}</span>
//                     <span>{flight[0]?.reg}</span>
//                     <span>{flight[0]?.alt} ft</span>
//                     <span>{flight[0]?.gspeed} kts</span>

//                 </div>
//             </div>

//         </div >
//     )
// }