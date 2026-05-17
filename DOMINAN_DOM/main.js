// ── AÑO DINÁMICO ──
document.getElementById('anio').textContent = new Date().getFullYear();

// ── MENÚ HAMBURGUESA ──
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', function () {
  navLinks.classList.toggle('open');
});

// Cerrar menú al hacer clic en un enlace (móvil)
navLinks.querySelectorAll('a').forEach(function (enlace) {
  enlace.addEventListener('click', function () {
    navLinks.classList.remove('open');
  });
});

// ── VALIDACIÓN DEL FORMULARIO ──
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  var nombre  = document.getElementById('nombre');
  var email   = document.getElementById('email');
  var mensaje = document.getElementById('mensaje');
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var valido = true;

  // Validar nombre
  if (nombre.value.trim().length < 2) {
    document.getElementById('err-nombre').classList.add('visible');
    nombre.style.borderColor = '#c0392b';
    valido = false;
  } else {
    document.getElementById('err-nombre').classList.remove('visible');
    nombre.style.borderColor = '';
  }

  // Validar email
  if (!emailRegex.test(email.value.trim())) {
    document.getElementById('err-email').classList.add('visible');
    email.style.borderColor = '#c0392b';
    valido = false;
  } else {
    document.getElementById('err-email').classList.remove('visible');
    email.style.borderColor = '';
  }

  // Validar mensaje
  if (mensaje.value.trim().length < 5) {
    document.getElementById('err-mensaje').classList.add('visible');
    mensaje.style.borderColor = '#c0392b';
    valido = false;
  } else {
    document.getElementById('err-mensaje').classList.remove('visible');
    mensaje.style.borderColor = '';
  }

  // Si todo es válido, mostrar mensaje de éxito
  if (valido) {
    document.getElementById('contactForm').style.display = 'none';
    document.getElementById('form-exito').style.display = 'block';
  }
});
