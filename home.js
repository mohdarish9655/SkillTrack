
function goToCourses(){
    window.location.href = "course.html";
}

function goToAbout(){
    window.location.href = "aboutus.html";
}

function goToContact(){
    window.location.href = "contact.html";
}

// Toggle mobile menu
function toggleMenu(){
    const menu = document.querySelector('.nav-menu');
    menu.classList.toggle('show');
}

// Button click animation
const buttons = document.querySelectorAll('.btn');
buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        btn.style.transform = "scale(0.95)";
        setTimeout(() => btn.style.transform = "scale(1)", 150);
    });
});

// Modal logic
function openModal(type){
    document.getElementById('modal').style.display='flex';
    if(type==='login'){
        document.getElementById('login-form').style.display='block';
        document.getElementById('signup-form').style.display='none';
    }
}

function closeModal(){
    document.getElementById('modal').style.display = 'none';
}

window.onclick = function(e){
    const modal = document.getElementById('modal');
    if(e.target === modal){
        modal.style.display = "none";
    }
}

function toggleForm(){
    const login = document.getElementById('login-form');
    const signup = document.getElementById('signup-form');
    if(login.style.display==='block'){
        login.style.display='none';
        signup.style.display='block';
    } else {
        login.style.display='block';
        signup.style.display='none';
    }
}



function signup(){
    const u = document.getElementById('signup-username').value;
    const p = document.getElementById('signup-password').value;
    if(u in users){
        alert('Username already exists!');
    } else {
        users[u]=p;
        alert('Account created! You can now login.');
        toggleForm();
    }
}

// Auto update year in footer
document.getElementById('year').textContent = new Date().getFullYear();



async function login() {
    const u = document.getElementById('login-username').value;
    const p = document.getElementById('login-password').value;

    if (!u || !p) { alert("Username and password required"); return; }

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: u, password: p })
        });

        const data = await response.json();

        if (data.success) {
            alert(data.message); // "Login successful"
            closeModal();
            // Optional: redirect to dashboard
            // window.location.href = "/dashboard.html";
        } else {
            alert(data.message || 'Invalid credentials!');
        }
    } catch (err) {
        console.error(err);
        alert('Server error. Try again later.');
    }
}

async function signup() {
    const student_name = document.getElementById('signup-username').value;
    const username = document.getElementById('signup-username').value;
    const phone_N = document.getElementById('signup-username').value;
    const pass = document.getElementById('signup-password').value;

    if (!student_name || !u || !p ) { alert("Username and password required"); return; }

    try {
        const response = await fetch('/api/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ studentname:student_name, username: u, phonenumber: phone_N , password: p })
        });

        const data = await response.json();

        if (data.success) {
            alert(data.message); // "Account created"
            toggleForm(); // switch to login form
        } else {
            alert(data.message || 'Signup failed!');
        }
    } catch (err) {
        console.error(err);
        alert('Server error. Try again later.');
    }
}