// Önbellekte varsa oradan döndürür, yoksa fetch edip saklar.
async function loadPkm(url) {
    if (cachedPkm[url]) return cachedPkm[url];
    try {
        let response = await fetch(url);
        let data = await response.json();
        cachedPkm[url] = data;
        return data;
    } catch (error) {
        console.log("Error loading:", error);
    }
}

// start'tan end'e kadar Pokémon'ları (liste + detay) yükler.
async function loadPkms(start, end) {
    let url = `https://pokeapi.co/api/v2/pokemon?limit=${end - start}&offset=${start}`;
    let listData = await loadPkm(url);
    let pkmList = [];
    for (let i = 0; i < listData.results.length; i++) {
        pkmList[i] = await loadPkm(listData.results[i].url);
    }
    return pkmList;
}

