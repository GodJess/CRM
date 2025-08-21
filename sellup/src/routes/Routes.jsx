import { Routes, Route } from 'react-router-dom'
import AddContent from "../components/Add/AddContent.jsx"
import Widgets from "../components/Widgets/Widgets.jsx"
import Messenger from "../components/Messenger/Messenger.jsx"
import Settings from "../components/Settings/Settings.jsx"
import Analytics from "../components/Analitics/Analitics.jsx"
import Emails from "../components/Emails/Emails.jsx"
import Document from "../components/Documents/Documents.jsx"
import Home from "../components/Home.jsx"

const Routing = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/widgets" element={<Widgets />} />
            <Route path="/documents" element={<Document />} />
            <Route path="/emails" element={<Emails />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/messenger" element={<Messenger />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/add" element={<AddContent />} />
        </Routes>
    )
}

export default Routing