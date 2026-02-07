import Button from "../../components/ui/Button"

function Introduction() {
    return (
    <div className="container">
        <div className="card">
            <h2 className="title">Stay motivated</h2>
            <p className="text">Stay healthy</p>
            <p className="text">Stay fit</p>
            <p className="text">Stay alert</p>
            <Button link="/login">Sign in</Button>
            <Button link="/register">Register now</Button>
        </div>
    </div>
) }

export default Introduction