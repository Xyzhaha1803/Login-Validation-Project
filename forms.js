const login_container = document.getElementById('Login_Container')
const create_container = document.getElementById('Create_Container')

// Sign Up form toggle
function togglesignup(){
    login_container.classList.add('is_hidden')
    create_container.classList.add('is_shown')
}

// Create Container
function togglelogin(){
    login_container.classList.remove('is_hidden')
    create_container.classList.remove('is_shown')
}