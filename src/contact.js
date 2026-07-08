const loadContact = () => {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const div = document.createElement('div');
    div.innerHTML = `
        <div class="contact-container">
            <h1 class="contact-title">Contact Us</h1>
            <div class="contact-card">
                <div class="contact-info">
                    <span class="contact-label">Email</span>
                    momohouse@email.com
                </div>
                <div class="contact-info">
                    <span class="contact-label">Phone</span>
                    123-456-7890
                </div>
                <div class="contact-info">
                    <span class="contact-label">Address</span>
                    123 Momo Street, Kathmandu, Nepal
                </div>
                <div class="contact-info">
                    <span class="contact-label">Hours</span>
                    10:00 AM – 10:00 PM &nbsp;|&nbsp; Closed Tuesdays
                </div>
                <div class="contact-info">
                    <span class="contact-label">Delivery</span>
                    Available on UberEats & DoorDash
                </div>
            </div>
        </div>
    `;
    content.appendChild(div);
};

export default loadContact;