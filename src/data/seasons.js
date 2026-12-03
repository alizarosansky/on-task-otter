// Teacher-toggled Jewish holiday packs. When a pack is turned on in Settings,
// its room decorations and otter costumes/held items appear in the shop.
// When turned off, unbought items hide from the shop and already-bought items
// are safely tucked away until the teacher turns that holiday pack on again.

export const holidayPacks = [
  {
    id: "hanukkah",
    icon: "🕎",
  },
  {
    id: "passover",
    icon: "🫓",
  },
  {
    id: "sukkot",
    icon: "🌿",
  },
  {
    id: "shabbat",
    icon: "🕯️",
  },
  {
    id: "purim-rosh",
    icon: "🍯",
  },
];

export const DEFAULT_ENABLED_HOLIDAYS = [];

export const normalizeEnabledHolidays = (value) => {
  if (!Array.isArray(value)) return DEFAULT_ENABLED_HOLIDAYS;
  const valid = new Set(holidayPacks.map((pack) => pack.id));
  return [...new Set(value.filter((id) => valid.has(id)))];
};

/** Whether an item (room decor or otter accessory) should be visible right now. */
export const isItemActiveForHolidays = (item, enabledHolidays) =>
  !item?.season || enabledHolidays.includes(item.season);
