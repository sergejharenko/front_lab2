function initVisitCounter() {
    let count = localStorage.getItem('visitCount') || 0;
    count = parseInt(count) + 1;
    localStorage.setItem('visitCount', count);
    
    const countEl = document.getElementById('visit-count');
    if (countEl) countEl.textContent = `Загрузок страницы: ${count}`;
}

initVisitCounter();

async function loadImageWithFallback(url, container) {
    return new Promise((resolve) => {
        const img = document.createElement('img');
        img.src = url;
        
        img.onload = () => {
            container.appendChild(img);
            resolve(true);
        };
        
        img.onerror = () => {
            const p = document.createElement('p');
            p.className = 'error';
            p.textContent = "Can’t load image";
            container.appendChild(p);
            resolve(false);
        };
    });
}

async function loadImagesSequential() {
    const container = document.getElementById('images-sequential');
    container.innerHTML = '<p>Загрузка...</p>';
    
    const urls = [];
    for (let i = 0; i < 5; i++) {
        const url = prompt(`Введите URL картинки #${i + 1}:`, 'https://picsum.photos/300/200?random=' + i); // ссылка работает только с vpn
        if (url) urls.push(url);
    }
    
    container.innerHTML = '';
    
    for (const url of urls) {
        await loadImageWithFallback(url, container);
    }
}

async function loadImagesParallel() {
    const container = document.getElementById('images-parallel');
    container.innerHTML = '<p>Загрузка...</p>';
    
    const urls = [];
    for (let i = 0; i < 5; i++) {
        const url = prompt(`Введите URL картинки #${i + 1}:`, 'https://picsum.photos/300/200?random=' + (i + 10)); // ссылка работает только с vpn
        if (url) urls.push(url);
    }
    
    container.innerHTML = '';
    
    const promises = urls.map(url => {
        const wrapper = document.createElement('div');
        wrapper.style.margin = '10px';
        container.appendChild(wrapper);
        
        return loadImageWithFallback(url, wrapper);
    });
    
    await Promise.all(promises);
}

const BLOCKED_COUNTRIES = new Set([
    "Russia", "Russian Federation",
    "Belarus",
    "Afghanistan",
    "China",
    "Venezuela",
    "Iran"
]);

async function getIPCountry(ip) {
    try {
        const response = await fetch(`https://api.geoiplookup.io/${ip}`);
        const data = await response.json();
        return data.country_name || "Unknown";
    } catch (e) {
        console.error(e);
        return "Error";
    }
}

async function checkIPs() {
    const resultDiv = document.getElementById('ip-result');
    resultDiv.innerHTML = '<p>Проверка IP...</p>';
    
    const ips = [];
    for (let i = 0; i < 5; i++) {
        const ip = prompt(`Введите IP #${i + 1}:`);
        if (ip) ips.push(ip.trim());
    }
    
    const countries = [];
    let hasBlocked = false;
    
    for (const ip of ips) {
        const country = await getIPCountry(ip);
        countries.push({ip, country});
        
        if (BLOCKED_COUNTRIES.has(country)) {
            hasBlocked = true;
        }
    }
    
    if (hasBlocked) {
        resultDiv.innerHTML = `<p style="color: red; font-size: 1.2em;">Our services are not available in your country</p>`;
    } else {
        resultDiv.innerHTML = `<p style="color: green; font-size: 1.2em;">Welcome to our website!</p>`;
    }
    
    const details = document.createElement('details');
    details.style.marginTop = '15px';
    details.innerHTML = `<summary>Детали проверки</summary>`;
    
    const ul = document.createElement('ul');
    countries.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.ip} - ${item.country}`;
        ul.appendChild(li);
    });
    details.appendChild(ul);
    resultDiv.appendChild(details);
}