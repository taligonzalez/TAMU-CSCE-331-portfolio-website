var style = document.getElementById("mainStyle");

function toggleStyleSheet(){
        if(style.getAttribute("href") == "style.css") {
            localStorage.setItem("style", "altstyle.css");
            style.setAttribute("href", "altstyle.css");
        }
        else {
            localStorage.setItem("style", "style.css");
            style.setAttribute("href", "style.css");
        } 
}


window.onload = function(){
    style.setAttribute("href", localStorage.getItem("style") || "style.css");
}

const navbarToggle = document.querySelector('.navToggle');
const navbarMenu = document.querySelector('.navLinks');

navbarToggle.addEventListener('click', () => {
    navbarToggle.classList.toggle('active');
    navbarMenu.classList.toggle('active');
});
