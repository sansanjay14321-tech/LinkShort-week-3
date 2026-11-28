async function loadDashboard() {
    try {
        
        const response = await fetch('/api/links');
        const links = await response.json();

        document.getElementById('totalLinks').textContent =
            links.length;

        const totalClicks = links.reduce(
            (sum, link) => sum + link.clicks, 0
        );

        document.getElementById('totalClicks').textContent =
            totalClicks;

        const popularResponse = await fetch('/api/links?sort=popular');
        const popularLinks = await popularResponse.json();

        document.getElementById('popularLinks').innerHTML =
            popularLinks.map(link =>
                `<p>${link.code} - ${link.clicks} clicks</p>`
            ).join('');

        document.getElementById('recentLinks').innerHTML =
            links.map(link =>
                `<p>${link.code} - ${link.url}</p>`
            ).join('');

    } catch (error) {
        console.error('Dashboard error:', error);
    }
}

loadDashboard();