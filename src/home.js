const loadHome = () => {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const div = document.createElement('div');
    div.innerHTML = `
        <h1>Welcome to Momo House</h1>
        <p>The best Nepali restaurant in town.</p>
        <p>Open daily from 10am to 10pm.</p>
    `;
    content.appendChild(div);
};

export default loadHome;