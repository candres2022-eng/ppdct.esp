(() => {
    const documento = document.documentElement;
    const botonTema = document.querySelector('#theme');
    const botonMenu = document.querySelector('#menu');
    const navegacion = document.querySelector('#nav');
    const botonesFiltro = [...document.querySelectorAll('[data-filter]')];
    const tarjetasProyecto = [...document.querySelectorAll('.project')];

    function aplicarTema(tema) {
        documento.dataset.theme = tema;
        botonTema.textContent = tema === 'dark' ? '☀' : '☾';
        botonTema.setAttribute('aria-label', tema === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro');
    }

    try {
        aplicarTema(localStorage.getItem('ppdct-theme') === 'light' ? 'light' : 'dark');
    } catch {
        aplicarTema('dark');
    }

    botonTema.addEventListener('click', () => {
        const nuevoTema = documento.dataset.theme === 'dark' ? 'light' : 'dark';
        aplicarTema(nuevoTema);
        try {
            localStorage.setItem('ppdct-theme', nuevoTema);
        } catch {
            return;
        }
    });

    function cerrarMenu() {
        navegacion.classList.remove('open');
        botonMenu.setAttribute('aria-expanded', 'false');
    }

    botonMenu.addEventListener('click', () => {
        const menuAbierto = navegacion.classList.toggle('open');
        botonMenu.setAttribute('aria-expanded', String(menuAbierto));
    });

    navegacion.querySelectorAll('a').forEach(enlace => enlace.addEventListener('click', cerrarMenu));
    document.addEventListener('keydown', evento => {
        if (evento.key === 'Escape') cerrarMenu();
    });

    botonesFiltro.forEach(boton => {
        boton.addEventListener('click', () => {
            botonesFiltro.forEach(opcion => {
                opcion.classList.toggle('active', opcion === boton);
                opcion.setAttribute('aria-pressed', String(opcion === boton));
            });
            tarjetasProyecto.forEach(tarjeta => {
                const categorias = tarjeta.dataset.category.split(' ');
                tarjeta.hidden = boton.dataset.filter !== 'all' && !categorias.includes(boton.dataset.filter);
            });
        });
    });

    document.querySelector('#year').textContent = new Date().getFullYear();
})();
