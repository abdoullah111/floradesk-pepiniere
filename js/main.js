
import {renderPlants} from "./render.js";
import { getPlants } from "./itemsService.js";



let allPlants = [];
async function afficherPlants(){
    const data = await getPlants();
    allPlants = data.plants
    renderPlants(allPlants);
}
afficherPlants();