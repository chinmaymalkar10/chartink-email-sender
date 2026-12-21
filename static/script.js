function fetchLogs() {
    fetch('/logs')
        .then(res => res.json())
        .then(data => {
            const sudaBuyDiv = document.getElementById("sudaBuyLogs");
            const sudaSellDiv = document.getElementById("sudaSellLogs");
            const adxBuyDiv = document.getElementById("adxBuyLogs");
            const aayushiBuyDiv = document.getElementById("aayushiBuyLogs");
            const aayushiSellDiv = document.getElementById("aayushiSellLogs");

            sudaBuyDiv.innerHTML = "";
            sudaSellDiv.innerHTML = "";
            adxBuyDiv.innerHTML = "";
            aayushiBuyDiv.innerHTML = "";
            aayushiSellDiv.innerHTML = "";

            data.suda_buy.forEach(line => {
                const p = document.createElement('p');
                p.textContent = line;
                sudaBuyDiv.appendChild(p);
            });

            data.suda_sell.forEach(line => {
                const p = document.createElement('p');
                p.textContent = line;
                sudaSellDiv.appendChild(p);
            });

            data.adx_buy.forEach(line => {
                const p = document.createElement('p');
                p.textContent = line;
                adxBuyDiv.appendChild(p);
            });

            data.aayushi_buy.forEach(line => {
                const p = document.createElement('p');
                p.textContent = line;
                aayushiBuyDiv.appendChild(p);
            });

            data.aayushi_sell.forEach(line => {
                const p = document.createElement('p');
                p.textContent = line;
                aayushiSellDiv.appendChild(p);
            });
        });
}

setInterval(fetchLogs, 5000);
window.onload = fetchLogs;
