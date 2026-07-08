const loadMenu = () => {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const div = document.createElement('div');
    div.innerHTML = `
        <h1>Our Menu</h1>
        <h2>Starters</h2>
        <p>Momo (Steamed) - $8</p>
        <p>Momo (Fried) - $9</p>
        <h2>Mains</h2>
        <p>Keema Noodles - $10</p>
        <p>Dal Bhat - $12</p>
    `;
    content.appendChild(div);
};

export default loadMenu;