function openInfo(evt, tabName) {
  tabcontent = document.getElementsByClassName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) tabcontent[i].style.display = "none";

  tablinks = document.getElementsByClassName("tablinks");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" active", "");
  }

  document.getElementById(tabName).style.display = "block";
  evt.currentTarget.className += " active";
}

// Read preferences from the Client tab controls
function getUserPrefs() {
  return {
    vegetarian: document.getElementById("prefVegetarian").checked,
    glutenFree: document.getElementById("prefGlutenFree").checked,
    organicPref: document.getElementById("prefOrganic").value
  };
}

// Called whenever preferences change
function updateProductList() {
  populateListProductChoices("displayProduct");
}

function populateListProductChoices(displayDivId) {
  const s2 = document.getElementById(displayDivId);
  s2.innerHTML = "";

  const prefs = getUserPrefs();
  const filteredProducts = restrictListProducts(products, prefs);

  if (filteredProducts.length === 0) {
    const msg = document.createElement("p");
    msg.textContent = "No products match your preferences.";
    s2.appendChild(msg);
    return;
  }

  for (let i = 0; i < filteredProducts.length; i++) {
    const p = filteredProducts[i];

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "product";
    checkbox.value = p.name;
    s2.appendChild(checkbox);

    const label = document.createElement("label");
    label.htmlFor = p.name;

    const organicTag = p.organic ? " (Organic)" : "";
    label.appendChild(
      document.createTextNode(`${p.name} - $${p.price.toFixed(2)}${organicTag}`)
    );

    s2.appendChild(label);
    s2.appendChild(document.createElement("br"));
  }
}

function selectedItems() {
  const ele = document.getElementsByName("product");
  const chosenProducts = [];

  const c = document.getElementById("displayCart");
  c.innerHTML = "";

  const para = document.createElement("p");
  para.innerHTML = "You selected:";
  para.appendChild(document.createElement("br"));

  for (let i = 0; i < ele.length; i++) {
    if (ele[i].checked) {
      chosenProducts.push(ele[i].value);

      // show item with price
      const prod = products.find(p => p.name === ele[i].value);
      const line = document.createElement("span");
      line.textContent = prod
        ? `${prod.name} - $${prod.price.toFixed(2)}`
        : ele[i].value;

      para.appendChild(line);
      para.appendChild(document.createElement("br"));
    }
  }

  c.appendChild(para);

  const total = getTotalPrice(chosenProducts);
  const totalNode = document.createElement("p");
  totalNode.innerHTML = `<strong>Total Price:</strong> $${total.toFixed(2)}`;
  c.appendChild(totalNode);
}
