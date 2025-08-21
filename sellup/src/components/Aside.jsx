import logoMenu from '../assets/LogoMenu.png'
import './Aside.css'
import { NavLink } from 'react-router-dom'

const Aside = () => {
    return (
        <div className="asise-block">
            <div className="aside-header">
                <div className="aside-logo" style={{backgroundImage: `url(${logoMenu})`}}></div>
            </div>
            <div className="aside-menu-container">
                <NavLink to="/" className="menu-element" activeclassname="active">
                    <div className="element-icon"><ion-icon name="home"></ion-icon></div>
                </NavLink>
                <NavLink to="/widgets" className="menu-element" activeclassname="active">
                    <div className="element-icon"><ion-icon name="apps"></ion-icon></div>
                </NavLink>
                <NavLink to="/documents" className="menu-element" activeclassname="active">
                    <div className="element-icon"><ion-icon name="document"></ion-icon></div>
                </NavLink>
                <NavLink to="/emails" className="menu-element" activeclassname="active">
                    <div className="element-icon"><ion-icon name="mail-unread"></ion-icon></div>
                </NavLink>
                <NavLink to="/analytics" className="menu-element" activeclassname="active">
                    <div className="element-icon"><ion-icon name="trending-up"></ion-icon></div>
                </NavLink>
                <NavLink to="/messenger" className="menu-element" activeclassname="active">
                    <div className="element-icon"><ion-icon name="person"></ion-icon></div>
                </NavLink>
                <NavLink to="/settings" className="menu-element" activeclassname="active">
                    <div className="element-icon"><ion-icon name="settings"></ion-icon></div>
                </NavLink>
                <NavLink to="/add" className="menu-element" activeclassname="active">
                    <div className="element-icon"><ion-icon name="add"></ion-icon></div>
                </NavLink>
            </div>
        </div>
    )
}

export default Aside