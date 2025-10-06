function loadUsers() {
    const content = document.getElementById('content');
    content.innerHTML = usersModule.render();
}

function loadProductsFromAPI() {
    fetch('http://localhost:3000/api/products')
        .then(res => res.json())
        .then(products => {
            const content = document.getElementById('content');
            content.innerHTML = '<h3>Productos</h3><ul>' + products.map(p => `<li>${p.name} - ${p.category} - $${p.price}</li>`).join('') + '</ul>';
        });
}

function loadInventoryFromAPI() {
    const content = document.getElementById('content');
    content.innerHTML = '<h3>Cargando inventario...</h3>';

    fetch('http://localhost:3000/api/inventory')
        .then(res => res.json())
        .then(inventory => {
            let html = '<h3>Inventario</h3><ul>';
            inventory.forEach(i => {
                html += `<li>${i.product} - Cantidad: ${i.quantity}</li>`;
            });
            html += '</ul>';
            content.innerHTML = html;

            // Mostrar formulario para agregar inventario
            loadProductsForInventory();
        });
}

