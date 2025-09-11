import { BrowserRouter as Router,Routes,Route } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import Analytics from "./pages/Analytics"
import Available from "./pages/Available"
import Assets from "./pages/Assets"
import TrendingNews from "./pages/TrendingNews"
import Settings from "./pages/Settings"
import Purchase from "./pages/Purchase"




function App() {
 
  return (
 <Router>
  <Routes>

<Route path="/dashboard" element={<Dashboard />}   />
<Route path="/analytics" element={<Analytics />}   />
<Route path="/available" element={<Available />}   />
<Route path="/assets" element={<Assets />}   />
<Route path="/trending" element={<TrendingNews />}   />
<Route path="/settings" element={<Settings />}   />
<Route path="/purchase" element={<Purchase />}   />




  </Routes>
 </Router>
  )
}

export default App
