
export async function loadPlants(path, options = {}){
    const controller = new AbortController();
    const timeOutId = setTimeout(function(){
        controller.abort();
    },8000);

    try{
        const response = await fetch(path, {
            ...options,
            signal: controller.signal,
        }); 
        if(!response.ok){
            throw{
                type: "http",
                status: response.status,
                message: `Error http ${response.status}`
            }
        }
        return await response.json();
    }catch(error){
        if(error.name === "AbortError"){
            throw{
                type: "timeout",
                message: "La requête a expiré."
            }
        }
        if(error.type){
            throw error
        }
        if(!navigator.onLine){
            throw{
                type: "offline",
                message: "Vous êtes hors ligne."
            }
        }if(error.name === "SyntaxError"){
            throw{
                type: "parse",
                message: "Impossible de lire les données du serveur."
            }
        }
    }finally{
        clearTimeout(timeOutId)
    }
}