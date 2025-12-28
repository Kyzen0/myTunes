function openModal() {
    document.getElementById('loginModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('loginModal').style.display = 'none';
}

function showSignup() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('signupForm').style.display = 'block';
}

function showLogin() {
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
}

function handleLogin() {
    var email = document.getElementById('loginEmail').value;
    var password = document.getElementById('loginPassword').value;

    if (email && password) {
        window.location.href = 'app.html';
    } else {
        alert('Please fill in all fields');
    }
}

function handleSignup() {
    var name = document.getElementById('signupName').value;
    var email = document.getElementById('signupEmail').value;
    var password = document.getElementById('signupPassword').value;

    if (name && email && password) {
        window.location.href = 'app.html';
    } else {
        alert('Please fill in all fields');
    }
}

// Close modal when clicking outside of it
window.onclick = function (event) {
    var modal = document.getElementById('loginModal');
    if (event.target == modal) {
        closeModal();
    }
}