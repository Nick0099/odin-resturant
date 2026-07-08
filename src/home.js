const loadHome = () => {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const div = document.createElement('div');
    div.innerHTML = `
        <h1 class="home-title">Welcome to Momo House</h1>
        <p class="home-description">The best Nepali restaurant in town.</p>
        <p class="home-hours">Open daily from 10am to 10pm.</p>
    `;
    content.appendChild(div);
};

export default loadHome;