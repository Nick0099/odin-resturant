const loadMenu = () => {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const div = document.createElement('div');
    div.innerHTML = `
        <div class="menu-container">
            <h1 class="menu-title">Our Menu</h1>

            <h2 class="menu-subtitle">Starters</h2>
            <table class="menu-table">
                <tr>
                    <td class="menu-item">Momo</td>
                    <td class="menu-type">Steamed</td>
                    <td class="menu-type">Fried</td>
                    <td class="menu-type">Jhol</td>
                </tr>
                <tr>
                    <td class="menu-item">Veg</td>
                    <td class="menu-price">$8.00</td>
                    <td class="menu-price">$8.25</td>
                    <td class="menu-price">$8.50</td>
                </tr>
                <tr>
                    <td class="menu-item">Chicken</td>
                    <td class="menu-price">$9.00</td>
                    <td class="menu-price">$9.25</td>
                    <td class="menu-price">$9.50</td>
                </tr>
                <tr>
                    <td class="menu-item">Buff</td>
                    <td class="menu-price">$9.00</td>
                    <td class="menu-price">$9.25</td>
                    <td class="menu-price">$9.50</td>
                </tr>
            </table>

            <h2 class="menu-subtitle">Mains</h2>
            <table class="menu-table">
                <tr>
                    <td class="menu-item"></td>
                    <td class="menu-type">Veg</td>
                    <td class="menu-type">Chicken</td>
                    <td class="menu-type">Buff / Mutton</td>
                </tr>
                <tr>
                    <td class="menu-item">Keema Noodles</td>
                    <td class="menu-price">$8.00</td>
                    <td class="menu-price">$8.25</td>
                    <td class="menu-price">$8.50</td>
                </tr>
                <tr>
                    <td class="menu-item">Nepali Khana</td>
                    <td class="menu-price">$9.00</td>
                    <td class="menu-price">$9.25</td>
                    <td class="menu-price">$9.50</td>
                </tr>
                <tr>
                    <td class="menu-item">Sekuwa</td>
                    <td class="menu-price">—</td>
                    <td class="menu-price">$9.25</td>
                    <td class="menu-price">$9.50</td>
                </tr>
            </table>

            <p class="menu-note">
                * All prices are in USD &nbsp;&nbsp;
                Open 10:00 AM – 10:00 PM, last order at 9:30 PM &nbsp;&nbsp;
                Closed on Tuesdays<br>
                Reservations accepted for groups of 10 or more — call us at 123-456-7890<br>
                Available on UberEats and DoorDash — check availability in your area
            </p>
        </div>
    `;
    content.appendChild(div);
};

export default loadMenu;