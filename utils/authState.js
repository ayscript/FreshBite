// This is the JavaScript file for checking if a user is currently logged in or not
const userData = localStorage.getItem("currentUser")
const currentPath = window.location.pathname;

if(userData && currentPath === "/login.html") {
    window.location.href = "/dashboard/index.html";
} else if (!userData && currentPath === "/dashboard/index.html") {
    window.location.href = "/login.html";   
}