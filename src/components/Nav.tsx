import {Link} from "react-router-dom"
import '../styles/nav.css'

function Nav() {
  return (
    <div className="nav">
      <ul>
        <li><Link to="/counter">Counter</Link></li>
        <li><Link to="/counterlocal">Counter Local</Link></li>
        <li><Link to="/typescript">Typescript</Link></li>
      </ul>
    </div>
  )
}

export default Nav
