function openDetail(index) {
    detailIndex = index;
    renderDetail();
    document.getElementById("detailDialog").showModal();
    document.body.classList.add("no-scroll");
}

function renderDetail() {
    let pkm = currentPkmList[detailIndex];
    document.getElementById("detailCard").innerHTML = getDetailHTML(pkm, detailIndex);
}

function closeDetail() {
    document.getElementById("detailDialog").close();
}

function closeDetailOnBackdrop(event) {
    if (event.target === document.getElementById("detailDialog")) {
        closeDetail();
    }
}

function detailOnClose() {
    document.body.classList.remove("no-scroll");
}

function nextPkm(index) {
    detailIndex = (index + 1) % currentPkmList.length;
    renderDetail();
}

function prevPkm(index) {
    detailIndex = (index - 1 + currentPkmList.length) % currentPkmList.length;
    renderDetail();
}

function getDetailHTML(pkm, index) {
    let mainType = pkm.types[0].type.name;
    return `
        ${getDetailTopHTML(pkm, mainType)}
        ${getDetailNavHTML(index)}
    `;
}

function getDetailTopHTML(pkm, mainType) {
    return `
        <div class="detail-top bg-${mainType}">
            <button class="detail-close" aria-label="Close details" onclick="closeDetail()">&#10005;</button>
            <span class="pkm-id">#${pkm.id}</span>
            <img class="detail-img" src="${getPkmImage(pkm)}" alt="${pkm.name}">
            <span class="pkm-name">${pkm.name}</span>
            <span class="types">${createTypesHTML(pkm.types)}</span>
        </div>
    `;
}

function getDetailNavHTML(index) {
    return `
        <div class="detail-nav">
            <button class="detail-arrow" aria-label="Previous Pokemon" onclick="prevPkm(${index})">&#8592;</button>
            <button class="detail-arrow" aria-label="Next Pokemon" onclick="nextPkm(${index})">&#8594;</button>
        </div>
    `;
}
