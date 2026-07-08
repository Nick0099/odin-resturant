const loadContact = () => {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const div = document.createElement('div');
    div.innerHTML = `
        <h1 class="contact-title">Contact Us</h1>
        <p class="contact-info">Email: momohouse@email.com</p>
        <p class="contact-info">Phone: +977 9800000000</p>
        <p class="contact-info">Address: Kathmandu, Nepal</p>
    `;
    content.appendChild(div);
};

export default loadContact;