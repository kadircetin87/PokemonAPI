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

async function loadPkms(start, end) {
    let pkmList = [];
    if (end > popularNames.length) end = popularNames.length;
    for (let i = start; i < end; i++) {
        pkmList[i - start] = await loadPkm(PKM_API + popularNames[i]);
    }
    return pkmList;
}

