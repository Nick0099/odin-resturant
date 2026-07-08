const loadContact = () => {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const div = document.createElement('div');
    div.innerHTML = `
        <h1>Contact Us</h1>
        <p>Email: momohouse@email.com</p>
        <p>Phone: +977 9800000000</p>
        <p>Address: Kathmandu, Nepal</p>
    `;
    content.appendChild(div);
};

export default loadContact;