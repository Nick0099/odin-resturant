const loadMenu = () => {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const div = document.createElement('div');
    div.innerHTML = `
    <div class="menu-container">
        <h1 class="menu-title">Our Menu</h1>
        <table class="menu-table">
        <tr><td>
        <h2 class="menu-subtitle">Starters</h2>
        </td></tr>    
        <tr>
                <td class="menu-item">Momo </td>
                <td class="menu-type">Steamed</td>
                <td class="menu-type">Fried</td>
                <td class="menu-type">Jhol</td>
        <tr>
                <td class="menu-item">Veg </td>
                <td class="menu-price">$8</td>
                <td class="menu-price">$8.25</td>
                <td class="menu-price">$8.50</td>
            </tr>
        <tr>
                <td class="menu-item">Chicken </td>
                <td class="menu-price">$9</td>
                <td class="menu-price">$9.25</td>
                <td class="menu-price">$9.50</td>
            </tr>
        <tr>
                <td class="menu-item">Buff </td>
                <td class="menu-price">$9</td>
                <td class="menu-price">$9.25</td>
                <td class="menu-price">$9.50</td>
            </tr>
            
        <tr><td><h2 class="menu-subtitle">Mains</h2></td></tr>
           <tr>
                <td class="menu-item"> </td>
                <td class="menu-type">Veg</td>
                <td class="menu-type">Chicken</td>
                <td class="menu-type">Buff/Mutton</td>
        <tr>
                <td class="menu-item">Keema Noodles </td>
                <td class="menu-price">$8</td>
                <td class="menu-price">$8.25</td>
                <td class="menu-price">$8.50</td>
            </tr>
        <tr>
                <td class="menu-item">Nepali Khana </td>
                <td class="menu-price">$9</td>
                <td class="menu-price">$9.25</td>
                <td class="menu-price">$9.50</td>
            </tr>
        <tr>
                <td class="menu-item">Sekuwa </td>
                <td class="menu-price">X</td>
                <td class="menu-price">$9.25</td>
                <td class="menu-price">$9.50</td>
            </tr>
        </table>
        <aside>
        <p class="menu-note">
            *All prices are in USD
            <br>
            Open From 10:00 AM to 10:00 PM last order at 9:30 PM
            <br>
            We are closed on Tuesdays
            <br>
            Bookings are accepted for 10 or more people. Please call us at 123-456-7890 to make a reservation.
            <br> 
            We do deliveries through UberEats and DoorDash. Please check their websites for availability in your area.
            </p>
        </aside>
        </div>

        `;
    content.appendChild(div);
};

export default loadMenu;