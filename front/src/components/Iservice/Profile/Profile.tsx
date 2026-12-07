import { useNavigate } from "react-router-dom";
import s from "./Profile.module.scss";
import React from "react";
import Button from "../../../common/buttons/Button";
import { AppDispatch, RootState } from "../../../store/store";
import { useDispatch, useSelector } from "react-redux";
import { getUsers } from "../../../store/reducers/authReducer/authReducer";
import { IUser } from "../../../types/types";
import classNames from "classnames";



const Profile: React.FC = () => {
    const navigate = useNavigate();
    const user = useSelector((state: RootState) => state.auth.user);
    const users = useSelector((state: RootState) => state.auth.users);
    console.log(user.role)
    const dispatch = useDispatch<AppDispatch>();
    return (
        <div className={s.profile} >
            <h1 className={s.profile__header}>Profile</h1>
            <div className={s.user} >
                <div className={s.user__block} >
                    <span className={s.user__block__title}>First Name</span>
                    <span>{user.firstName}</span>
                </div>
                <div className={s.user__block} >
                    <span className={s.user__block__title}>Last Name</span>
                    <span>{user.lastName}</span>
                </div>
                <div className={s.user__block} >
                    <span className={s.user__block__title}>E-mail</span>
                    <span>{user.email}</span>
                </div>
                <div className={s.user__block} >
                    <span className={s.user__block__title}>Position</span>
                    <span>{user.position}</span>
                </div>
                <div className={s.user__block} >
                    <span className={s.user__block__title}>Role</span>
                    <span>{user.role}</span>
                </div>
                <div className={s.user__block} >
                    <span className={s.user__block__title}>Activated</span>
                    <span>{user.isActivated ? "Yes" : "No"}</span>
                </div>
            </div>
            <div className={s.profile__buttons} >

                {user.role === "admin" && <Button text="Add User"
                    color="green"
                    btnType={"button"}
                    handler={() => navigate('/signup')} />}
                <Button text="Users"
                    color="green"
                    btnType={"button"}
                    handler={() => dispatch(getUsers())} />
            </div >

            {user.role === 'admin' && <div className={s.users}>
                <h1 className={s.users__header}>Users</h1>
                <div className={classNames(s.users__container, s.users__titles)}>
                    <div className={s.user__item}>First Name</div>
                    <div className={s.user__item}>Last Name</div>
                    <div className={s.user__item}>Email</div>
                    <div className={s.user__item}>Position</div>
                    <div className={s.user__item}>Role</div>
                </div>
                {users.map((user: IUser) => <div className={s.users__container}>
                    <div className={s.user__item}>{user.firstName}</div>
                    <div className={s.user__item}>{user.lastName}</div>
                    <div className={s.user__item}>{user.email}</div>
                    <div className={s.user__item}>{user.position}</div>
                    <div className={s.user__item}>{user.role}</div>
                </div>)}
                <div className={s.users__buttons}>
                    <Button text="Back"
                        color="white"
                        btnType={"button"}
                        handler={() => navigate('/')} />
                </div>

            </div>}




        </div>
    )
}

export default Profile;