// ============ ITEM RARITIES CONFIG ============
// Change the rarity of any kit or player here
// Valid values: "COMMON", "RARE", "EPIC", "LEGENDARY"

const KIT_RARITIES = {
    "Brazil": "LEGENDARY",
    "Argentina": "LEGENDARY",
    "Germany": "EPIC",
    "France": "EPIC",
    "Spain": "EPIC",
    "Italy": "EPIC",
    "England": "RARE",
    "Portugal": "RARE",
    "Netherlands": "RARE",
    "Croatia": "RARE",
    "Uruguay": "RARE",
    "Japan": "COMMON",
    "Mexico": "COMMON",
    "South Korea": "COMMON",
    "Morocco": "RARE",
    "Senegal": "COMMON",
    "USA": "COMMON",
    "Belgium": "RARE",
    "Colombia": "COMMON",
    "Nigeria": "COMMON",
};

const PLAYER_RARITIES = {
    "Messi": "LEGENDARY",
    "Ronaldo": "LEGENDARY",
    "Mbappe": "LEGENDARY",
    "Neymar": "EPIC",
    "Modric": "EPIC",
    "De Bruyne": "EPIC",
    "Haaland": "EPIC",
    "Salah": "EPIC",
    "Lewandowski": "RARE",
    "Vinicius Jr": "RARE",
    "Bellingham": "RARE",
    "Pedri": "RARE",
    "Hakimi": "RARE",
    "Son": "RARE",
    "Pele": "LEGENDARY",
    "Maradona": "LEGENDARY",
    "Zidane": "EPIC",
    "R. Carlos": "RARE",
    "Beckham": "EPIC",
    "Ronaldinho": "LEGENDARY",
};

// Helper to get rarity for an item
function getItemRarity(type, name) {
    if (type === 'kit') {
        return KIT_RARITIES[name] || "COMMON";
    } else {
        return PLAYER_RARITIES[name] || "COMMON";
    }
}
