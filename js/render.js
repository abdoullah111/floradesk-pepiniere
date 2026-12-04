
const plantsList = document.getElementById('plants-list');
export function renderPlants(plants){
    plantsList.textContent = "";
    
    plants.forEach(plant => {
    const card = document.createElement('article')
    card.className = "card";

    const image = document.createElement('img');
    image.src = plant.image;
    card.appendChild(image);
    image.alt = plant.name;
    image.className = "card-img"

    const tag = document.createElement('p');
    tag.textContent = "stock positive";
    card.appendChild(tag);
    tag.classList.add('tag');
    tag.classList.remove('badge-critique')

    const name = document.createElement('p');
    name.textContent = plant.name;
    card.appendChild(name);
    name.className = "card-name"

    const scientificName = document.createElement('p');
    scientificName.textContent = plant.scientificName
    card.appendChild(scientificName);
    scientificName.className = "card-scientificName"

    const category = document.createElement('p');
    category.textContent = plant.category;
    card.appendChild(category);
    category.className = "card-category"

    const quantity = document.createElement('p');
    quantity.textContent = plant.quantity;
    card.appendChild(quantity);
    quantity.className = "card-quantity";
    if(plant.quantity <= 5){
        tag.textContent = "Rupture de stock ⚠️";
        tag.classList.add('badge-critique');
        tag.classList.remove('tag');
    }

    const price = document.createElement('p');
    price.textContent = plant.price + " DH";
    card.appendChild(price);
    price.className = "card-price";

    const action = document.createElement('div');
    card.appendChild(action);
    action.className = "card-action"

    const btnModifier = document.createElement('button');
    btnModifier.textContent = "modifier";
    action.appendChild(btnModifier);
    btnModifier.className = "btn-modifier";
    btnModifier.dataset.id = plant.id;

    const btnSupprimer = document.createElement('button');
    btnSupprimer.textContent = "delete";
    action.appendChild(btnSupprimer);
    btnSupprimer.className = "btn-supprimer";
    btnSupprimer.dataset.id = plant.id;


    plantsList.appendChild(card);

});
}


