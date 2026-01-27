import {Link} from "react-router-dom"

function Button({link, children}) {
    return (
        <Link to={link} className="btn">
            {children}
        </Link>
    );
}

export default Button;