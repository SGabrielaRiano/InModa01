const productsModule = (() => {
    const products = [];

    function addProduct(name, category, price) {
        products.push({ name, category, price });
        alert('Producto agregado correctamente');
    }

    function render() {
        let html = '<h3>Productos</h3>';
        html += '<ul>';
        products.forEach(p => {
            html += `<li>${p.name} - ${p.category} - $${p.price}</li>`;
        });
        html += '</ul>';
        return html;
    }

    return {
        addProduct,
        render
    };
})();
