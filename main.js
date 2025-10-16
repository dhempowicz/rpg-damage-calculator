const hitLocations = [
  { name: "Głowa", range: [1, 8], multiplier: 2.0 },
  { name: "Tors", range: [25, 75], multiplier: 1.0 },
  { name: "Ręce", range: [9, 24], multiplier: 0.5 },
  { name: "Nogi", range: [76, 100], multiplier: 0.5 },
];

const damageTypes = ["PIERCING", "ENERGY", "PRIMITIVE"];

// domyślne wartości pancerza
let armorValues = {
  "Głowa": { PIERCING: 3, ENERGY: 5, PRIMITIVE: 3 },
  "Tors": { PIERCING: 2, ENERGY: 4, PRIMITIVE: 3 },
  "Ręce": { PIERCING: 1, ENERGY: 2, PRIMITIVE: 1 },
  "Nogi": { PIERCING: 2, ENERGY: 3, PRIMITIVE: 2 },
};

// generowanie tabeli pancerza
function renderArmorInputs() {
  const container = document.getElementById("armorTable");
  container.innerHTML = "";

  const table = document.createElement("table");
  const header = document.createElement("tr");
  header.innerHTML = `<th>Lokacja</th>${damageTypes.map(t => `<th>${t}</th>`).join("")}`;
  table.appendChild(header);

  hitLocations.forEach(loc => {
    const tr = document.createElement("tr");
    const nameCell = document.createElement("td");
    nameCell.textContent = loc.name;
    tr.appendChild(nameCell);

    damageTypes.forEach(type => {
      const td = document.createElement("td");
      const input = document.createElement("input");
      input.type = "number";
      input.min = "0";
      input.value = armorValues[loc.name][type];
      input.addEventListener("input", () => {
        armorValues[loc.name][type] = parseFloat(input.value);
      });
      td.appendChild(input);
      tr.appendChild(td);
    });

    table.appendChild(tr);
  });

  container.appendChild(table);
}

renderArmorInputs();

// kalkulacja obrażeń
document.getElementById("calcBtn").addEventListener("click", () => {
  const roll = parseInt(document.getElementById("roll").value);
  const base = parseFloat(document.getElementById("baseDamage").value);
  const type = document.getElementById("damageType").value;
  const isMelee = document.getElementById("meleeCheckbox").checked;

  if (isNaN(roll) || roll < 1 || roll > 100) {
    return alert("Podaj rzut między 1 a 100!");
  }
  if (isNaN(base) || base <= 0) {
    return alert("Podaj poprawną wartość obrażeń bazowych!");
  }

  const loc = hitLocations.find(l => roll >= l.range[0] && roll <= l.range[1]);
  let armor = armorValues[loc.name][type];
  if (isMelee) armor = armor / 2;

  const reduced = Math.max(base - armor, 0);
  const finalDamage = reduced * loc.multiplier;

  document.getElementById("result").innerHTML = `
    <div class="result-box">
      <h2>Wynik:</h2>
      <p><strong>Lokacja trafienia:</strong> ${loc.name}</p>
      <p><strong>Mnożnik:</strong> ×${loc.multiplier}</p>
      <p><strong>Pancerz (${type})${isMelee ? " (melee /2)" : ""}:</strong> ${armor}</p>
      <p><strong>Obrażenia po pancerzu:</strong> ${reduced.toFixed(2)}</p>
      <p><strong>Końcowe obrażenia:</strong> ${finalDamage.toFixed(2)}</p>
    </div>
  `;
});
