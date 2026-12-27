import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import { Provider, useDispatch } from 'react-redux';
import { AppDispatch, store } from './store/store';
import { BrowserRouter, HashRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import s from './index.module.scss';
import Main from './components/Main/Main';
import './18n';
import Auth from './components/Auth/Auth';
import { refreshToken } from './store/reducers/authReducer/authReducer';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import Iservice from './components/Iservice/Iservice';
import SignUp from './components/SignUp/SignUp';
import Fleet from './components/Main/Fleet/Fleet';
import Profile from './components/Iservice/Profile/Profile';
import Store from './components/Iservice/Store/Store';
import Requests from './components/Iservice/Requests/Requests';
import Tools from './components/Iservice/Tool/Tools';
import Engines from './components/Iservice/Engines/Engines';
import NewEngineForm from './components/Iservice/Engines/NewEngineForm/NewEngineForm';
import EngineFile from './components/Iservice/Engines/EngineFile/EngineFile';
import NewEcmDataForm from './components/Iservice/Engines/EngineFile/EcmData/NewEcmDataForm';
import Aircrafts from './components/Iservice/Aircrafts/Aircrafts';
import NewAircraftForm from './components/Iservice/Aircrafts/NewAircraftForm/NewAircraftForm';
import AircraftFile from './components/Iservice/Aircrafts/AircraftFile/AircraftFile';
import InstallEngine from './components/Iservice/Aircrafts/AircraftFile/InstallEngine/InstallEngine';
import RemoveEngine from './components/Iservice/Aircrafts/AircraftFile/RemoveEngine/RemoveEngine';
import Chart from './components/Iservice/Aircrafts/AircraftFile/Charts/Chart';
import Legs from './components/Iservice/Aircrafts/Legs/Legs';
import NewLeg from './components/Iservice/Aircrafts/Legs/NewLeg/NewLeg';
import PrintLegs from './components/Iservice/Aircrafts/Legs/PrintLegs/PrintLegs';
import Apus from './components/Iservice/Apus/Apus';
import NewApuForm from './components/Iservice/Apus/NewApuForm/NewApuForm';
import ApuFile from './components/Iservice/Apus/ApuFile/ApuFile';
import NewApuLimit from './components/Iservice/Apus/ApuFile/NewApuLimit/NewApuLimit';
import DelApuLimit from './components/Iservice/Apus/ApuFile/DelApuLimit/DelApuLimit';
import Gears from './components/Iservice/Gears/Gears';
import NewGearForm from './components/Iservice/Gears/NewGearForm/NewGearForm';
import GearFile from './components/Iservice/Gears/GearFile/GearFile';
import NewGearLimit from './components/Iservice/Gears/GearFile/NewGearLimit/NewGearLimit';
import InstallApu from './components/Iservice/Aircrafts/AircraftFile/InstallApu/InstallApu';
import RemoveApu from './components/Iservice/Aircrafts/AircraftFile/RemoveApu/RemoveApu';
import InstallGear from './components/Iservice/Aircrafts/AircraftFile/InstallGear/InstallGear';
import RemoveGear from './components/Iservice/Aircrafts/AircraftFile/RemoveGear/RemoveGear';
import DelEngineLimit from './components/Iservice/Engines/EngineFile/DelEngineLimit/DelEngineLimit';
import PrintEngineReport from './components/Iservice/Engines/EngineFile/PrintEngineReport/PrintEngineReport';
import NewCfm56Limit from './components/Iservice/Engines/EngineFile/NewCfm56Limit/NewCfm56Limit';
import NewFlight from './components/Iservice/Aircrafts/Legs/NewFlight/NewFlight';

const App: React.FC = () => {
  let location = useLocation();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(refreshToken())
  }, [dispatch])

  // const [path, setPath] = useState<string>();

  // const checkPath = (path: string) => {
  //   const pathArr = path.split('/');
  //   setPath(pathArr[1])
  // }
  // useEffect(() => {

  //   checkPath(location.pathname)
  // }, [location.pathname])

  const rootSegment = location.pathname.split('/')[1] || 'i-service';

  return (
    <>
      <TransitionGroup>
        <CSSTransition
          key={rootSegment}
          classNames={{
            enter: s.enter,
            enterActive: s.enterActive,
            enterDone: s.enterDone,
            exit: s.exit,
            exitActive: s.exitActive,
            exitDone: s.exitDone,
          }}
          timeout={500}
        >
          <Routes location={location}>
            {/* <Route path="*" element={<Main />} /> */}
            <Route path="auth" element={<Auth />} />
            {/* <Route path="fleet" element={<Fleet />} /> */}
            <Route path="*" element={<Iservice />} />
            <Route path="signup" element={<SignUp />} />
            <Route path="/i-service" element={<Iservice />}>
              <Route index element={<Store />} />
              <Route path="profile" element={<Profile />} />
              <Route path="requests" element={<Requests />} />
              <Route path="tools" element={<Tools />} />

              <Route path="aircrafts" element={<Aircrafts />} />
              <Route path="aircraft/:aircraftId/ecm" element={<NewEcmDataForm />} />
              <Route path="aircraft/:aircraftId" element={<AircraftFile />} />
              <Route path="aircrafts/new-aircraft" element={<NewAircraftForm />} />
              <Route path="aircraft/:aircraftId/legs" element={<Legs />} />
              <Route path="aircraft/:aircraftId/legs/create" element={<NewFlight />} />
              <Route path="aircraft/:aircraftId/legs/print" element={<PrintLegs />} />
              <Route path="aircraft/:aircraftId/engine/install" element={<InstallEngine />} />
              <Route path="aircraft/:aircraftId/engine/remove" element={<RemoveEngine />} />
              <Route path="aircraft/:aircraftId/apu/install" element={<InstallApu />} />
              <Route path="aircraft/:aircraftId/apu/remove" element={<RemoveApu />} />
              <Route path="aircraft/:aircraftId/chart" element={<Chart />} />
              <Route path="aircraft/:aircraftId/lg/install" element={<InstallGear />} />
              <Route path="aircraft/:aircraftId/lg/remove" element={<RemoveGear />} />

              <Route path="engines" element={<Engines />} />
              <Route path="engines/new-engine" element={<NewEngineForm />} />
              <Route path="engine/:engineId" element={<EngineFile />} />
              <Route path="engine/:engineId/limit" element={<NewCfm56Limit />} />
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
              <Route path="gear/:gearId/limit" element={<NewGearLimit />} />



            </Route>
            <Route path="*" element={<Navigate to="/i-service" replace />} />
          </Routes>
        </CSSTransition>
      </TransitionGroup>
    </>
  )
}

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <Provider store={store}>
    <HashRouter>
      <App />
    </HashRouter>
  </Provider >

);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
