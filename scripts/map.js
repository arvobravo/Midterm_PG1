const map = L.map("map").setView([
47.0804, 15.4520], 16);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

const locations = [
  { coords: [47.0775, 15.4494], targetId: "cardtitle1", title: "Main Building"},
  { coords: [47.0780, 15.4505], targetId: "cardtitle2", title: "Main Library"},
  { coords: [47.0781, 15.4491], targetId: "cardtitle3", title: "Wild Meadow"},
  { coords: [47.0761, 15.4503], targetId: "cardtitle4", title: "The Roundabout"},
  { coords: [47.0813, 15.4565], targetId: "cardtitle5", title: "Botanical Garden"},
  { coords: [47.0830, 15.4503], targetId: "cardtitle6", title: "Sport Institute"},
  { coords: [47.0792, 15.4491], targetId: "cardtitle7", title: "Boiler House Building"},
  { coords: [47.0786, 15.4509], targetId: "cardtitle8", title: "RESOWI"},
  { coords: [47.0807, 15.4471], targetId: "cardtitle9", title: "Molecular Biology Building"},
  { coords: [47.0791, 15.4487], targetId: "cardtitle10", title: "Geography Library"}
];

L.control.scale({
  position: "bottomleft",
  metric: true,
  imperial: false,
  maxWidth: 200
}).addTo(map)

const legend = L.control({ position: "bottomright" });
legend.onAdd = () => {
  const div = L.DomUtil.create("div", "map-legend");
  L.DomEvent.disableClickPropagation(div);
  L.DomEvent.disableScrollPropagation(div);

  div.innerHTML = `
    <strong>Points Of Interest</strong>
    <ol>
      ${locations.map((loc, i) => `<li data-index="${i}">${loc.title}</li>`).join("")}
    </ol>
  `;

  div.addEventListener("click", (e) => {
    const item = e.target.closest("li");
    if (!item) return;

    const loc = locations[item.dataset.index];
    map.flyTo(loc.coords, 17);
  });

  return div;
};

legend.addTo(map);

locations.forEach(loc => {
  L.marker(loc.coords)
    .addTo(map)
    .bindTooltip(loc.title, {
      direction: "top",
      offset: [-15, -10]
    })
    .on("click", () => {
      const targetDiv = document.getElementById(loc.targetId);
      if (targetDiv) {
        targetDiv.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
});