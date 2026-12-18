// Sayfa açıldığında ilk 20 Pokémon'u yükler.
function init() {
    loadAndShowPkm();
}

// Pokémon'ları yükleyip ekrana basar (dersin akışı: yükle → ata → bas).
async function loadAndShowPkm() {
    showLoadingSpinner();
    let pkmList = await loadPkms(0, listStart + PKM_PER_PAGE);
    currentPkmList = pkmList;
    listStart = listStart + PKM_PER_PAGE;
    renderList();
    hideLoadingSpinner();
}

// Güncel listeyi <ul id="content"> içine basar.
function renderList() {
    let contentBox = document.getElementById("content");
    let html = "";
    for (let i = 0; i < currentPkmList.length; i++) {
        html += renderPkmCard(currentPkmList[i]);
    }
    contentBox.innerHTML = html;
}

// Tek bir kartın HTML'ini döndürür (ayrı template fonksiyonu).
function renderPkmCard(pkm) {
    let mainType = pkm.types[0].type.name;
    return `
        <li class="pkm-item">
            <button class="pokemon-card bg-${mainType}" aria-label="Show details of ${pkm.name}">
                <span class="pkm-id">#${pkm.id}</span>
                <img class="pkm-img" src="${getPkmImage(pkm)}" alt="${pkm.name}">
                <span class="pkm-name">${pkm.name.toUpperCase()}</span>
                <span class="types">${createTypesHTML(pkm.types)}</span>
            </button>
        </li>
    `;
}

// Büyük resim adresini döndürür.
function getPkmImage(pkm) {
    return pkm.sprites.other["official-artwork"].front_default;
}

// Tip dizisini ikonlu rozet HTML'ine çevirir.
function createTypesHTML(types) {
    let html = "";
    for (let i = 0; i < types.length; i++) {
        let typeName = types[i].type.name;
        html += `<span class="type-badge"><img src="assets/icons/types/${typeName}.svg" alt="">${typeName}</span>`;
    }
    return html;
}

// Yükleme ekranını gösterir, Load more butonunu kilitler.
function showLoadingSpinner() {
    document.getElementById("loadingOverlay").classList.remove("d-none");
    document.getElementById("loadMoreBtn").disabled = true;
}

// Yükleme ekranını gizler, Load more butonunu açar.
function hideLoadingSpinner() {
    document.getElementById("loadingOverlay").classList.add("d-none");
    document.getElementById("loadMoreBtn").disabled = false;
}

