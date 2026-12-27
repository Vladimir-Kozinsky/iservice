import React, { useEffect, useRef, useState } from 'react';
import { Transition } from 'react-transition-group';
import { TransitionStatus } from 'react-transition-group/Transition';
import s from './LegInput.module.scss'
import classNames from 'classnames';

type transitionStylesType = {
    entering: { [key: string]: string };
    entered: { [key: string]: string };
    exiting: { [key: string]: string };
    exited: { [key: string]: string };
    unmounted?: { [key: string]: string };
}

const transitionStyles: transitionStylesType = {
    entering: { opacity: '1' },
    entered: { opacity: '1' },
    exiting: { opacity: '0' },
    exited: { opacity: '0' },
};

const LegInput: React.FC<any> = (props) => {
    const nodeRef = useRef(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    useEffect(() => {
        if (props.error) setErrorMessage(props.error)
    }, [props.error])
    return (
        <div className={s.input}>
            <input className={classNames(s.input__field, !props.value ? s.input__field__null : '')} {...props} />
            <Transition
                nodeRef={nodeRef}
                in={props.error ? true : false}
                timeout={500}
                onExited={() => setErrorMessage(null)}
                unmountOnExit >
                {(state: TransitionStatus) => (
                    <div className={s.input__message} ref={nodeRef} style={{
                        ...transitionStyles[state]
                    }} >
                        <div className={s.input__message__triangle}></div>
                        <div className={s.input__message__block}>
                            <p>{errorMessage}</p>
                        </div>
                    </div >
                )}
            </Transition>
        </div >
    )
}

export default LegInput;