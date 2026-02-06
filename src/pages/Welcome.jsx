import Button from "../components/ui/Button"

function Introduction() {
    return <div className="welcome_page">
        <h2>Stay motivated</h2>
        <p>Stay healthy</p>
        <p>Stay fit</p>
        <p>Stay alert</p>
        <Button link="/login">Sign in</Button>
        <Button link="/register">Register now</Button>
    </div>
}

export default Introduction