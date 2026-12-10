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
