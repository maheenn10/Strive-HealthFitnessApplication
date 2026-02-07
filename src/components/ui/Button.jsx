import {Link} from "react-router-dom"
import "./Button.css"

function Button({link, children}) {
    return (
        <Link to={link} className="button">
            {children}
        </Link>     
    );
}

export default Button;