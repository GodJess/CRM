import './Home.css'
import Miki from '../assets/Miki.png'

const Home = () =>{
    return(
        <div className="main-components">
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
            <div className="main-components-container">
                <div className="components-info">
                    <div className="components-info-main-block">
                        <div className="info-greeting-block">
                            <h1>Hello, Yakov</h1>
                        </div>
                        <div className="info-subtruk-block">
                            <div className="info-subtruk">
                                <div className="block-bookmark">
                                    <div className="book-mark">
                                        <div className="mark"></div>
                                        <div className="mark"></div>
                                        <div className="mark"></div>
                                    </div>

                                </div>
                            </div>
                            <div className="info-subtruk">

                                <div className="block-bookmark2">
                                    <div className="book-mark">
                                        <div className="mark2"></div>
                                        <div className="mark2"></div>
                                        <div className="mark2"></div>
                                    </div>

                                </div>

                                <div className="block-bookmark">
                                    <div className="book-mark">
                                        <div className="mark"></div>
                                        <div className="mark"></div>
                                        <div className="mark"></div>
                                    </div>

                                </div>
                            </div>
                            <div className="info-subtruk">
                                                                <div className="block-bookmark2">
                                    <div className="book-mark">
                                        <div className="mark2"></div>
                                        <div className="mark2"></div>
                                        <div className="mark2"></div>
                                    </div>

                                </div>
                            </div>
                        </div>

                    </div>
                </div>
                <div className="component-statistic">
                    <div className="container-statistic"></div>
                </div>
            </div>
        </div>
    )
}
 export default Home