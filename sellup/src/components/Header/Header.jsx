import Miki from '../../assets/Miki.png'
import './Header.css'

const Header = ()=>{
    return(
         <div className="main-components-header">
                <div className="block-search">
                    <div className="search-buuton"><ion-icon name="search"></ion-icon></div>
                    <input type="text" className="search-input" placeholder="Search here..." />
                </div>

                <div className="app-name-block">
                    <h1>SellUp.ru</h1>
                </div>

                <div className="user-block-info">
                    <div className="user-info">
                        <div className="user-name-block">Yakov Makeichik</div>
                        <div className="user-mail-block">Ssdzteshdt@mail.ru</div>
                    </div>
                    <div className="block-user-img">
                        <div className="user-img" style={{backgroundImage: `url(${Miki})`}}></div>
                    </div>
                    <div className="change-profiel"><ion-icon name="arrow-dropdown"></ion-icon></div>
                </div>
            </div>
    )
}

export default Header