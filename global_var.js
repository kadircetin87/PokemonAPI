// Güncel ekrandaki Pokémon listesi (tüm yüklenenler)
let currentPkmList = [];

// Sonraki yüklemenin kaçıncı Pokémon'dan başlayacağı
let listStart = 0;

// Bir seferde kaç Pokémon yüklenecek (checklist: 20–40)
const PKM_PER_PAGE = 20;

// Önbellek: URL -> veri (aynı URL ikinci kez fetch edilmez)
let cachedPkm = {};

