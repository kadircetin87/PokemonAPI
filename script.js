function init() {
    loadAndShowPkm();
}

async function loadAndShowPkm() {
    showLoadingSpinner();
    let pkmList = await loadPkms(0, listStart + PKM_PER_PAGE);
    currentPkmList = pkmList;
    listStart = listStart + PKM_PER_PAGE;
    renderList();
    hideLoadingSpinner();
}

function renderList() {
    let contentBox = document.getElementById("content");
    let html = "";
    for (let i = 0; i < currentPkmList.length; i++) {
        html += renderPkmCard(currentPkmList[i], i);
    }
    contentBox.innerHTML = html;
}

function renderPkmCard(pkm, index) {
    let mainType = pkm.types[0].type.name;
    return `
        <li class="pkm-item">
            <button class="pokemon-card bg-${mainType}" aria-label="Show details of ${pkm.name}" onclick="openDetail(${index})">
                <span class="pkm-id">#${pkm.id}</span>
                <img class="pkm-img" src="${getPkmImage(pkm)}" alt="${pkm.name}">
                <span class="pkm-name">${pkm.name}</span>
                <span class="types">${createTypesHTML(pkm.types)}</span>
            </button>
        </li>
    `;
}

function getPkmImage(pkm) {
    return pkm.sprites.other["official-artwork"].front_default;
}

function createTypesHTML(types) {
    let html = "";
    for (let i = 0; i < types.length; i++) {
        let typeName = types[i].type.name;
        html += `<span class="type-badge"><img src="assets/icons/types/${typeName}.svg" alt="">${typeName}</span>`;
    }
    return html;
}

function showLoadingSpinner() {
    document.getElementById("loadingOverlay").classList.remove("d-none");
    document.getElementById("loadMoreBtn").disabled = true;
}

function hideLoadingSpinner() {
    document.getElementById("loadingOverlay").classList.add("d-none");
    document.getElementById("loadMoreBtn").disabled = false;
}

