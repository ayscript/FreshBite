const logoutBtn = document.getElementById('logout')

logoutBtn.addEventListener('click', e => {
    localStorage.removeItem('currentUser')
    window.location.reload()
})