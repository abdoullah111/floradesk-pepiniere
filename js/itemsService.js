import { request } from "./api.js";

const baseUrl = "./data/plants.json"
export async function getPlants(){
    return await request(baseUrl);
    
}