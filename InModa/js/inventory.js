async function loadProductsForInventory() {
    const res = await fetch('http://localhost:3000/api/products');
    const products = await res.json();
    const select = document.getElementById('productSelect');
    select.innerHTML = '';
    products.forEach(p => {
        const option = document.createElement('option');
        option.value = p.id;
        option.textContent = `${p.name} (${p.category})`;
        select.appendChild(option);
    });
    document.getElementById('inventoryFormContainer').style.display = 'block';
}

async function submitInventory() {
    const product_id = document.getElementById('productSelect').value;
    const quantity = document.getElementById('quantityInput').value;
    if (!product_id || quantity <= 0) {
        alert('Seleccione un producto y cantidad válida');
        return;
    }

    const res = await fetch('http://localhost:3000/api/inventory', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({product_id, quantity})
    });
    const data = await res.json();
    alert(data.message);

    loadInventoryFromAPI();
}
