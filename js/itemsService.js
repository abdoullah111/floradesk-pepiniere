import { loadPlants } from "./api.js";

const baseUrl = "./data/plants.json"
export async function getPlants(){
    return await loadPlants(baseUrl);
    
}