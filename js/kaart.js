const kaart = L.map("kaart").setView([51.1455, 4.3385], 15);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

// Mijn eigen icoon
const logo = L.icon({
    iconUrl: "assests/images/gpt-image-2_Make_a_logo_of_a_person_working_internet_cables_in_a_server_with_this_colors_559-0 (1).jpg",
    iconSize: [48, 48],
    iconAnchor: [24, 48],
    popupAnchor: [0, -46]
});

L.marker([51.1455, 4.3385], {
    icon: logo,
    alt: "Hemiksem",
    title: "Hemiksem"
})
.addTo(kaart)
.bindPopup("Hemiksem, België");
