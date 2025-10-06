const inventoryModule = (() => {
    const inventory = [];

    function addInventory(product, quantity) {
        inventory.push({ product, quantity });
        alert('Inventario actualizado');
    }

    function render() {
        let html = '<h3>Inventario</h3>';
        html += '<ul>';
        inventory.forEach(i => {
            html += `<li>${i.product} - Cantidad: ${i.quantity}</li>`;
        });
        html += '</ul>';
        return html;
    }

    return {
        addInventory,
        render
    };
})();
