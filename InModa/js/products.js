async function addProduct(name, category, price) {
    const res = await fetch('http://localhost:3000/api/products', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name, category, price})
    });
    const data = await res.json();
    alert(data.message);
}

async function loadProductsFromAPI() {
    const res = await fetch('http://localhost:3000/api/products');
    const products = await res.json();
    const content = document.getElementById('content');
    content.innerHTML = '<h3>Productos</h3><ul>' + products.map(p => `<li>${p.name} - ${p.category} - $${p.price}</li>`).join('') + '</ul>';
}

