// Resalta el enlace del menú según la sección visible
function iniciarMenuScroll() {
  const enlaces = document.querySelectorAll('.nav-enlace');
  const secciones = document.querySelectorAll('[data-seccion]');

  function actualizarMenu() {
    const posicion = window.scrollY + 150;
    let idActual = 'inicio';

    secciones.forEach((seccion) => {
      if (posicion >= seccion.offsetTop) {
        idActual = seccion.id;
      }
    });

    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 20) {
      idActual = secciones[secciones.length - 1].id;
    }

    enlaces.forEach((enlace) => {
      const activo = enlace.getAttribute('href') === '#' + idActual;
      enlace.classList.toggle('activo', activo);
    });
  }

  window.addEventListener('scroll', actualizarMenu, { passive: true });
  actualizarMenu();
}

// Muestra cada sección con animación suave al hacer scroll
function iniciarAnimacionScroll() {
  const bloques = document.querySelectorAll('.revelar');

  if (!('IntersectionObserver' in window)) {
    bloques.forEach((bloque) => bloque.classList.add('visible'));
    return;
  }

  const observador = new IntersectionObserver((entradas, obs) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        obs.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.14 });

  bloques.forEach((bloque) => observador.observe(bloque));
}

// Mueve las imágenes del carrusel con las flechas izquierda y derecha
function iniciarCarrusel() {
  const pista = document.getElementById('carrusel-pista');
  const slides = document.querySelectorAll('.carrusel-slide');
  const btnAnterior = document.getElementById('carrusel-anterior');
  const btnSiguiente = document.getElementById('carrusel-siguiente');
  const contador = document.getElementById('carrusel-contador');
  let indiceActual = 0;

  function mostrarSlide(nuevoIndice) {
    indiceActual = (nuevoIndice + slides.length) % slides.length;
    pista.style.transform = 'translateX(-' + indiceActual * 100 + '%)';
    contador.textContent = indiceActual + 1 + ' / ' + slides.length;
  }

  btnAnterior.addEventListener('click', () => mostrarSlide(indiceActual - 1));
  btnSiguiente.addEventListener('click', () => mostrarSlide(indiceActual + 1));
}

// Abre y cierra la fotografía del carrusel en grande (lightbox)
function iniciarGaleriaLightbox() {
  const lightbox = document.getElementById('lightbox');
  const imagen = document.getElementById('lightbox-imagen');
  const texto = document.getElementById('lightbox-texto');
  const cerrar = document.getElementById('cerrar-lightbox');
  const botonesFoto = document.querySelectorAll('.carrusel-imagen-btn');

  function abrir(boton) {
    const img = boton.querySelector('img');
    const titulo = boton.querySelector('.carrusel-titulo');

    imagen.src = img.src;
    imagen.alt = img.alt;
    texto.textContent = titulo ? titulo.textContent : img.alt;
    lightbox.classList.add('abierto');
  }

  function ocultar() {
    lightbox.classList.remove('abierto');
    imagen.src = '';
  }

  botonesFoto.forEach((boton) => {
    boton.addEventListener('click', () => abrir(boton));
  });

  cerrar.addEventListener('click', ocultar);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      ocultar();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('abierto')) {
      ocultar();
    }
  });
}

// Controla la apertura y cierre del acordeón de datos prácticos
function iniciarAcordeon() {
  const items = document.querySelectorAll('.acordeon-item');

  items.forEach((item) => {
    const boton = item.querySelector('.acordeon-btn');
    const icono = item.querySelector('.acordeon-icono');

    boton.addEventListener('click', () => {
      const estabaAbierto = item.classList.contains('abierto');

      items.forEach((otro) => {
        otro.classList.remove('abierto');
        otro.querySelector('.acordeon-btn').setAttribute('aria-expanded', 'false');
        otro.querySelector('.acordeon-icono').textContent = '+';
      });

      if (!estabaAbierto) {
        item.classList.add('abierto');
        boton.setAttribute('aria-expanded', 'true');
        icono.textContent = '−';
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  iniciarMenuScroll();
  iniciarAnimacionScroll();
  iniciarCarrusel();
  iniciarGaleriaLightbox();
  iniciarAcordeon();
});
