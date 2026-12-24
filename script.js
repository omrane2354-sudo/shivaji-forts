const forts = [
  { name: "Shivneri", district: "Pune", info: "Birthplace of Shivaji Maharaj (1630)." },
  { name: "Raigad", district: "Raigad", info: "Capital of Swarajya and site of the 1674 coronation." },
  { name: "Rajgad", district: "Pune", info: "Capital of Swarajya before Raigad." },
  { name: "Sinhagad", district: "Pune", info: "Tanaji Malusare died retaking it in 1670." },
  { name: "Pratapgad", district: "Satara", info: "Site of the 1659 battle with Afzal Khan." },
  { name: "Sindhudurg", district: "Sindhudurg", info: "Sea fort off Malvan, begun in 1664." }
];

document.getElementById("forts").innerHTML = forts.map(f => `
  <div class="card">
    <h2>${f.name}</h2>
    <p><b>District:</b> ${f.district}</p>
    <p>${f.info}</p>
  </div>`).join("");