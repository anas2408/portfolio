const melding = document.getElementById("melding");
const lijst = document.getElementById("lijst");
const sjabloon = document.getElementById("sjabloon");

fetch("json/projecten.json")
    .then(response => {
        if (response.ok) {
            return response.json() ;
        } else {
            return Promise.reject(response.status);
        }

    })

    .then(data => {
        melding.textContent = "";
            for (const project of data.projecten) {
            const kaartje = sjabloon.content.cloneNode(true);
            kaartje.querySelector('[data-veld="titel"]').textContent = projecten.titel;
            kaartje.querySelector('[data-veld="samenvatting"]').textContent = projecten.samenvatting;
            kaartje.querySelector('[data-veld="afbeelding"]').textContent = projecten.afbeelding;
            kaartje.querySelector('[data-veld="alt"]').textContent = projecten.alt;
            kaartje.querySelector('[data-veld="url"]').textContent = projecten.url;

            lijst.append(kaartje);
        }

    })


    .catch(fout => {
    melding.textContent = "De apparaten konden niet worden geladen. Probeer het later opnieuw.";
    console.error("Fout bij het ophalen: " + fout);
    });