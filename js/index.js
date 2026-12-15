const vehicles = [
    {
        id: 1,
        condition: "Used",
        make: "Toyota",
        model: "RAV4",
        price: 28000
    },
    {
        id: 2,
        condition: "Used",
        make: "Honda",
        model: "Civic",
        price: 15000
    },
    {
        id: 3,
        condition: "New",
        make: "Ford",
        model: "F-150",
        price: 45000
    },
    {
        id: 4,
        condition: "New",
        make: "Tesla",
        model: "Model Y",
        price: 58000
    },
    {
        id: 5,
        condition: "Used",
        make: "Tesla",
        model: "Model 3",
        price: 35000
    }
];

const makeModelData = {
    Toyota: ["RAV4", "Corolla", "Camry"],
    Honda: ["Civic", "Accord", "CR-V"],
    Ford: ["F-150", "Escape", "Mustang"],
    Tesla: ["Model 3", "Model Y", "Model S"]
};

const makeSelect = document.getElementById("make");
const modelSelect = document.getElementById("model");

Object.keys(makeModelData).forEach(make => {
    const option = document.createElement("option");
    option.value = make;
    option.textContent = make;
    makeSelect.appendChild(option);
});

makeSelect.addEventListener("change", () => {

    modelSelect.innerHTML =
        '<option value="all">Model</option>';

    const selectedMake = makeSelect.value;

    if (selectedMake !== "all") {
        makeModelData[selectedMake].forEach(model => {

            const option = document.createElement("option");

            option.value = model;
            option.textContent = model;

            modelSelect.appendChild(option);

        });
    }

});

function displayVehicles(list) {

    const container =
        document.getElementById("resultsContainer");

    container.innerHTML = "";

    list.forEach(vehicle => {

        container.innerHTML += `
<div class="vehicle-card">
<h2>${vehicle.make} ${vehicle.model}</h2>
<p>${vehicle.condition}</p>
<p>$${vehicle.price.toLocaleString()}</p>
<button class="add btn-primary mt-4 block" data-name="${vehicle.make} ${vehicle.model}" data-price="${vehicle.price}">
Add to basket
</button>
</div>
`;

    });
}

displayVehicles(vehicles);

document
    .getElementById("searchBtn")
    .addEventListener("click", () => {

        const condition =
            document.getElementById("condition").value;

        const make =
            document.getElementById("make").value;

        const model =
            document.getElementById("model").value;

        const price =
            document.getElementById("price").value;

        const results = vehicles.filter(vehicle => {

            const conditionMatch =
                condition === "all" ||
                vehicle.condition === condition;

            const makeMatch =
                make === "all" ||
                vehicle.make === make;

            const modelMatch =
                model === "all" ||
                vehicle.model === model;

            const priceMatch =
                price === "all" ||
                vehicle.price <= Number(price);

            return (
                conditionMatch &&
                makeMatch &&
                modelMatch &&
                priceMatch
            );

        });

        if (results.length) {

            document
                .getElementById("noResults")
                .classList.add("hidden");

            displayVehicles(results);

        }
        else {

            document
                .getElementById("resultsContainer")
                .innerHTML = "";

            document
                .getElementById("noResults")
                .classList.remove("hidden");

        }

    });

document
    .getElementById("resetBtn")
    .addEventListener("click", () => {

        document.getElementById("condition").value = "all";
        document.getElementById("make").value = "all";
        document.getElementById("model").innerHTML =
            '<option value="all">Model</option>';
        document.getElementById("price").value = "all";

        displayVehicles(vehicles);

        document
            .getElementById("noResults")
            .classList.add("hidden");

    });

document
    .getElementById("menuButton")
    .addEventListener("click", () => {

        document
            .getElementById("mobileMenu")
            .classList.toggle("hidden");

    });
