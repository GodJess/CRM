import logoMenu from '../assets/LogoMenu.png'
import './Aside.css'

const Aside = ()=>{
    return(
        <div className="asise-block">
            <div className="aside-header">
                <div className="aside-logo" style={{backgroundImage: `url(${logoMenu})`}}></div>
            </div>
            <div className="aside-menu-container">
                <div className="menu-element">
                    <div className="element-icon"><ion-icon name="home"></ion-icon></div>
                </div>
                <div className="menu-element">
                    <div className="element-icon"><ion-icon name="apps"></ion-icon></div>
                </div>
                <div className="menu-element">
                    <div className="element-icon"><ion-icon name="document"></ion-icon></div>
                </div>
                <div className="menu-element">
                    <div className="element-icon"><ion-icon name="mail-unread"></ion-icon></div>
                </div>
                <div className="menu-element">
                    <div className="element-icon"><ion-icon name="trending-up"></ion-icon></div>
                </div>
                <div className="menu-element">
                    <div className="element-icon"><ion-icon name="person"></ion-icon></div>
                </div>
                <div className="menu-element">
                    <div className="element-icon"><ion-icon name="settings"></ion-icon></div>
                </div>
                <div className="menu-element">
                    <div className="element-icon"><ion-icon name="add"></ion-icon></div>
                </div>

            </div>
        </div>
    )
}

export default Aside