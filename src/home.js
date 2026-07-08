const loadHome = () => {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const div = document.createElement('div');
    div.innerHTML = `
        <div class="home-container">
            <h1 class="home-title">Welcome to Momo House</h1>
            <p class="home-tagline">"Where every bite tells a Nepali story"</p>
            <p class="home-description">
                Nestled in the heart of the city, Momo House brings you authentic Nepali 
                flavors crafted with love and tradition. From hand-folded momos to hearty 
                dal bhat, every dish is made fresh daily using family recipes passed down 
                through generations.
            </p>
            <p class="home-hours">Open Daily 10:00 AM – 10:00 PM &nbsp;|&nbsp; Last Order 9:30 PM &nbsp;|&nbsp; Closed Tuesdays</p>
        </div>
    `;
    content.appendChild(div);
};

export default loadHome;