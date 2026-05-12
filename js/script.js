/* ============================================
   TRIBU CAFÉ — JavaScript Principal
   ============================================ */

// Determinar ruta base (relativa) según la página actual
function getRutaBase() {
  const path = window.location.pathname;
  if (path.includes('/pages/')) {
    return '../';
  }
  return './';
}

// ============================================
// MENÚ HAMBURGUESA
// ============================================
function inicializarMenuMovil() {
  const hamburguesa = document.getElementById('hamburguesa');
  const menuMovil = document.getElementById('menu-movil');

  if (!hamburguesa || !menuMovil) return;

  hamburguesa.addEventListener('click', () => {
    hamburguesa.classList.toggle('abierto');
    menuMovil.classList.toggle('activo');
  });

  // Cerrar menú al hacer click en un enlace
  menuMovil.querySelectorAll('.nav__enlace').forEach(enlace => {
    enlace.addEventListener('click', () => {
      hamburguesa.classList.remove('abierto');
      menuMovil.classList.remove('activo');
    });
  });

  // Cerrar menú al hacer click fuera
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header__inner')) {
      hamburguesa.classList.remove('abierto');
      menuMovil.classList.remove('activo');
    }
  });
}

// ============================================
// MARCAR ENLACE ACTIVO EN NAVEGACIÓN
// ============================================
function marcarNavActiva() {
  const path = window.location.pathname;
  const enlaces = document.querySelectorAll('.nav__enlace, .nav__menu-movil .nav__enlace');

  enlaces.forEach(enlace => {
    const href = enlace.getAttribute('href');
    if (!href) return;

    // Normalizar
    const esInicio = (path.endsWith('index.html') || path === '/' || path.endsWith('/tribu-cafe/'));
    const hrefInicio = href.includes('index.html') || href === '.' || href === './';

    if (esInicio && hrefInicio) {
      enlace.classList.add('activo');
    } else if (!esInicio && href && path.includes(href.replace('../', '').replace('./', ''))) {
      if (href !== 'index.html' && href !== './' && href !== '../index.html') {
        enlace.classList.add('activo');
      }
    }
  });
}

// ============================================
// VALIDACIÓN DE FORMULARIO DE CONTACTO
// ============================================
function inicializarFormulario() {
  const formulario = document.getElementById('formulario-contacto');
  if (!formulario) return;

  const btnEnviar = formulario.querySelector('#btn-enviar');
  const mensajeExito = document.getElementById('mensaje-exito');

  function validarCampo(campo) {
    const valor = campo.value.trim();
    const contenedor = campo.closest('.campo');
    const errorEl = contenedor ? contenedor.querySelector('.campo__error') : null;

    campo.classList.remove('error');
    if (errorEl) errorEl.classList.remove('visible');

    if (campo.required && !valor) {
      campo.classList.add('error');
      if (errorEl) {
        errorEl.textContent = 'Este campo es obligatorio.';
        errorEl.classList.add('visible');
      }
      return false;
    }

    if (campo.type === 'email' && valor) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(valor)) {
        campo.classList.add('error');
        if (errorEl) {
          errorEl.textContent = 'Por favor ingresa un correo electrónico válido.';
          errorEl.classList.add('visible');
        }
        return false;
      }
    }

    if (campo.name === 'mensaje' && valor.length < 10) {
      campo.classList.add('error');
      if (errorEl) {
        errorEl.textContent = 'El mensaje debe tener al menos 10 caracteres.';
        errorEl.classList.add('visible');
      }
      return false;
    }

    return true;
  }

  // Validación en tiempo real al perder foco
  formulario.querySelectorAll('input, textarea, select').forEach(campo => {
    campo.addEventListener('blur', () => validarCampo(campo));
    campo.addEventListener('input', () => {
      if (campo.classList.contains('error')) validarCampo(campo);
    });
  });

  // Envío del formulario
  formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    const campos = formulario.querySelectorAll('input[required], textarea[required], select[required]');
    let formularioValido = true;

    campos.forEach(campo => {
      if (!validarCampo(campo)) formularioValido = false;
    });

    if (!formularioValido) return;

    // Simular envío
    if (btnEnviar) {
      btnEnviar.disabled = true;
      btnEnviar.textContent = 'Enviando...';
    }

    setTimeout(() => {
      formulario.style.display = 'none';
      if (mensajeExito) {
        mensajeExito.classList.add('visible');
        mensajeExito.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 1200);
  });
}

// ============================================
// FILTROS DE CAFICULTORES
// ============================================
function inicializarFiltros() {
  const filtros = document.querySelectorAll('.filtro-btn');
  const tarjetas = document.querySelectorAll('.tarjeta-caficultor');

  if (!filtros.length) return;

  filtros.forEach(filtro => {
    filtro.addEventListener('click', () => {
      // Actualizar estado activo
      filtros.forEach(f => f.classList.remove('activo'));
      filtro.classList.add('activo');

      const region = filtro.dataset.region;

      tarjetas.forEach(tarjeta => {
        if (region === 'todos') {
          tarjeta.style.display = 'flex';
        } else {
          const tarjetaRegion = tarjeta.dataset.region || '';
          tarjeta.style.display = tarjetaRegion.toLowerCase().includes(region.toLowerCase())
            ? 'flex'
            : 'none';
        }
      });
    });
  });
}

// ============================================
// ANIMACIONES DE ENTRADA (Intersection Observer)
// ============================================
function inicializarAnimaciones() {
  const elementosAnimados = document.querySelectorAll(
    '.tarjeta-caficultor, .beneficio-tarjeta, .valor-item, .equipo-card, .mv-card'
  );

  if (!elementosAnimados.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elementosAnimados.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

// ============================================
// INICIALIZACIÓN
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  inicializarMenuMovil();
  marcarNavActiva();
  inicializarFormulario();
  inicializarFiltros();
  inicializarAnimaciones();
});
