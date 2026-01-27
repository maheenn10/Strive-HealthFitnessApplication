import { supabase } from '../supabaseClient'
import { validateCredentials, validatePassword } from '../model/authModel'

export async function login (email, password) {
    console.log('Email:', email)
    console.log('Password:', password)
    validateCredentials(email, password)

    const {data, error} = await supabase.auth.signInWithPassword({
        email, 
        password
    })

    if (error) throw error

    return data.user
}

export async function signup (email, password) {
    validateCredentials(email, password)
    validatePassword(password)

    const { data, error } = await supabase.auth.signUp({
        email,
        password,
    })

    if (error) throw error

    return data.user
}

