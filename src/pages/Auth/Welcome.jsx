import Button from "../../components/ui/Button"

function Introduction() {
    return (
    <div className="container">
        <div className="card">
            <h2 className="title">Welcome</h2>
            <Button link="/login">Sign in</Button>
            <Button link="/register">Register now</Button>
        </div>
    </div>
) }

export default Introduction