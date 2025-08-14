document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === 'admin' && password === '1234') {
        alert('¡Bienvenido al sistema!');
        // Redirigir al sistema ERP
        window.location.href = 'sistema.html'; // Asegúrate de tener esta página
    } else {
        alert('Usuario o contraseña incorrectos');
    }
});