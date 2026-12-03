
import { renderPlants } from "./render.js";
import { getPlants } from "./itemsService.js";


let allPlants = [];
async function afficherPlants() {
    const data = await getPlants();
    allPlants = data.plants
    renderPlants(allPlants);
}
afficherPlants();

const plantDialog = document.getElementById('plant-dialog');
const btnAdd = document.getElementById('btn-add');
const closeModal = document.getElementById('close-modal');

btnAdd.addEventListener("click", function () {
    plantDialog.showModal()
});
closeModal.addEventListener('click', function () {
    plantDialog.close()
})

const plantForm = document.getElementById("plant-form");
const plantName = document.getElementById("plant-name");
const scientificName = document.getElementById("scientific-name");
const plantCategory = document.getElementById("plant-category");
const plantExposure = document.getElementById("plant-exposure");
const plantQuantity = document.getElementById("plant-quantity");
const plantPrice = document.getElementById("plant-price");
const plantImage = document.getElementById("plant-image");

const nameError = document.getElementById("name-error");
const scientificError = document.getElementById("scientific-error");
const categoryError = document.getElementById("category-error");
const exposureError = document.getElementById("exposure-error");
const quantityError = document.getElementById("quantity-error");
const priceError = document.getElementById("price-error");
const imageError = document.getElementById("image-error");

plantForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = plantName.value.trim();
    const scientific = scientificName.value.trim();
    const category = plantCategory.value;
    const exposure = plantExposure.value;
    const quantity = Number(plantQuantity.value);
    const price = Number(plantPrice.value);
    const image = plantImage.value.trim();

    const regexName = /^[A-Za-zÀ-ÿ\s'-]+$/;
    const regexUrl = /^https?:\/\/.+/i;

    let isValid = true;

    if (name === "" || !regexName.test(name)) {
        nameError.textContent = "Le nom est obligatoire et doit contenir uniquement des lettres.";
        isValid = false;
    } else {
        nameError.textContent = "";
    }

    if (scientific === "" || !regexName.test(scientific)) {
        scientificError.textContent = "Le nom scientifique est obligatoire et doit contenir uniquement des lettres.";
        isValid = false;
    } else {
        scientificError.textContent = "";
    }

    if (category === "") {
        categoryError.textContent = "Veuillez choisir une catégorie.";
        isValid = false;
    } else {
        categoryError.textContent = "";
    }

    if (exposure === "") {
        exposureError.textContent = "Veuillez choisir une exposition.";
        isValid = false;
    } else {
        exposureError.textContent = "";
    }

    if (plantQuantity.value === "" || !Number.isInteger(quantity) || quantity < 0) {
        quantityError.textContent = "La quantité est obligatoire et doit être un nombre entier positif ou nul.";
        isValid = false;
    } else {
        quantityError.textContent = "";
    }
    if (Number.isNaN(price) || price <= 0) {
        priceError.textContent = "Le prix doit être strictement positif.";
        isValid = false;
    } else {
        priceError.textContent = "";
    }

    if (image !== "" && !regexUrl.test(image)) {
        imageError.textContent = "L'URL de l'image est invalide.";
        isValid = false;
    } else {
        imageError.textContent = "";
    }
    if (!isValid) {
        return
    }
    if (plantToEdit === null) {
        allPlants.push({
            id: `plt-${String(allPlants.length + 1).padStart(3, "0")}`,
            name: name,
            scientificName: scientific,
            category: category,
            exposition: exposure,
            quantity: quantity,
            price: price,
            image: image
        })
    } else {
        const index = allPlants.findIndex(function (plant) {
            return plant.id === plantToEdit.id;
        });
        allPlants[index] = {
            id: plantToEdit.id,
            name: name,
            scientificName: scientific,
            category: category,
            exposition: exposure,
            quantity: quantity,
            price: price,
            image: image
        }
    }
    btnSubmit.textContent = "Ajouter";
    plantToEdit = null;
    renderPlants(allPlants);
    plantForm.reset();
    plantDialog.close();
});
//   ==============
//   supprimer
//   ============
const plantsList = document.getElementById('plants-list');
plantsList.addEventListener("click", function (e) {
    if (!e.target.classList.contains("btn-supprimer")) return;
    const id = e.target.dataset.id;
    const index = allPlants.findIndex(function (plant) {
        return plant.id === id;
    });
    if (!confirm("Êtes-vous sûr de vouloir supprimer cette plante ?")) {
        return;
    }
    allPlants.splice(index, 1);
    renderPlants(allPlants);
})
//   ================
//   modification
//   ================
const btnSubmit = document.getElementById('btn-submit');
let plantToEdit = null;
plantsList.addEventListener("click", function (e) {
    if (!e.target.classList.contains("btn-modifier")) return;
    const id = e.target.dataset.id;
    const index = allPlants.findIndex(function (plant) {
        return plant.id === id;
    });
    plantToEdit = allPlants[index];
    plantDialog.showModal();
    plantName.value = plantToEdit.name;
    scientificName.value = plantToEdit.scientificName;
    plantQuantity.value = plantToEdit.quantity;
    plantPrice.value = plantToEdit.price;
    plantCategory.value = plantToEdit.category;
    plantExposure.value = plantToEdit.exposition;
    plantImage.value = plantToEdit.image;

    btnSubmit.textContent = "modifier";
})

// // ================
// //  search
// ===============
const searchinput = document.getElementById('searche-input');
searchinput.addEventListener("input", function () {
    const searche = searchinput.value.trim().toLowerCase();
    const result = allPlants.filter(function (plant) {
        const searchePlantName = plant.name.toLowerCase().includes(searche);
        return searchePlantName;
    })
    renderPlants(result);
})

// ========================
//       filtre
// ========================      
const categorySelect = document.getElementById('category-select');
categorySelect.addEventListener("change", function(){
    const category = categorySelect.value.toLowerCase();
    if(category === "all"){
        renderPlants(allPlants);
        return;
    }
    const result = allPlants.filter(function(plant){
        return plant.category.toLowerCase().includes(category);
    })
    renderPlants(result);
})

// =======================
//       sort 
// ======================
const sortSelect = document.getElementById('sort-select');
sortSelect.addEventListener("change", function(){
    const sort = sortSelect.value;
    if(sort === "name-asc"){
        allPlants.sort((a, b) => a.name.localeCompare(b.name))
    }else if(sort === "name-desc"){
        allPlants.sort((a, b) => b.name.localeCompare(a.name));
    }else if(sort === "price-asc"){
        allPlants.sort((a, b) => a.price - b.price);
    }else if(sort === "price-desc"){
        allPlants.sort((a, b) => b.price - a.price)
    }else if(sort === "quantity"){
        allPlants.sort((a, b) => a.quantity - b.quantity)
    }
    renderPlants(allPlants);
});

