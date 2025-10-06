const usersModule = (() => {
    const users = [];

    function addUser(name, email, password) {
        users.push({ name, email, password });
        alert('Usuario registrado correctamente');
    }

    function render() {
        let html = '<h3>Usuarios</h3>';
        html += '<ul>';
        users.forEach(u => {
            html += `<li>${u.name} - ${u.email}</li>`;
        });
        html += '</ul>';
        return html;
    }

    return {
        addUser,
        render
    };
})();
