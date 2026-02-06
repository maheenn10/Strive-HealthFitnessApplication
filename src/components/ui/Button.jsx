import {Link} from "react-router-dom"

function Button({link, children}) {
    return (
        <div>
            <Link to={link} className="btn">
                {children}
            </Link>    
        </div> 
    );
}

export default Button;