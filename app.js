// Cargar movimientos guardados previamente o iniciar lista vacía
let movimientos = JSON.parse(localStorage.getItem('mis_finanzas')) || [];

function actualizarPantalla() {
    const lista = document.getElementById('lista-movimientos');
    lista.innerHTML = '';

    let totalIngresos = 0;
    let totalGastos = 0;

    movimientos.forEach((mov, index) => {
        if (mov.tipo === 'ingreso') {
            totalIngresos += mov.monto;
        } else {
            totalGastos += mov.monto;
        }

        const item = document.createElement('li');
        item.className = mov.tipo === 'ingreso' ? 'item-ingreso' : 'item-gasto';
        const signo = mov.tipo === 'ingreso' ? '+' : '-';
        
        item.innerHTML = `
            <span>${mov.concepto}</span>
            <strong>${signo}$${mov.monto.toLocaleString('es-CO')}</strong>
        `;
        lista.appendChild(item);
    });

    const saldo = totalIngresos - totalGastos;

    document.getElementById('saldo').innerText = `$${saldo.toLocaleString('es-CO')}`;
    document.getElementById('total-ingresos').innerText = `$${totalIngresos.toLocaleString('es-CO')}`;
    document.getElementById('total-gastos').innerText = `$${totalGastos.toLocaleString('es-CO')}`;
}

function registrarMovimiento() {
    const concepto = document.getElementById('concepto').value.trim();
    const monto = Number(document.getElementById('monto').value);
    const tipo = document.getElementById('tipo').value;

    if (concepto === '' || monto <= 0) {
        alert('Por favor escribe un concepto y un monto válido.');
        return;
    }

    movimientos.unshift({ concepto, monto, tipo });
    localStorage.setItem('mis_finanzas', JSON.stringify(movimientos));

    document.getElementById('concepto').value = '';
    document.getElementById('monto').value = '';
    
    actualizarPantalla();
}

function limpiarTodo() {
    if (confirm('¿Seguro que quieres borrar todo el historial?')) {
        movimientos = [];
        localStorage.removeItem('mis_finanzas');
        actualizarPantalla();
    }
}

// Iniciar la pantalla al abrir la página
actualizarPantalla();
