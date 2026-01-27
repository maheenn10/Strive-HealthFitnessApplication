export function validateCredentials (email, password) {
    if (!email || !password) {
        throw new Error ('Invalid login credentials')
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    
    if(!emailRegex.test(email)) {
        throw new Error ('Invalid email format')
    }
}

export function validatePassword (password) {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/
    
    if (!passwordRegex.test(password)) {
        throw new Error(
        'Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, and one special character'
    )
  }
}