// Всё, что меняется чаще всего: номер, цены, размеры. Остальной текст — в index.html.
// Номер WhatsApp подушек: только цифры, с 996. Пусто — кнопки заказа ведут в Директ Instagram.
const WHATSAPP = "996709000630";
const INSTAGRAM = "obnimimenya.kg";

// cena: null — «Цену подскажем»
const MODELI = {
  standart:   { imya: "Анатомическая подушка, стандартная", razmer: "135 × 80 см", ves: "около 2,5 кг", cena: 2200 },
  komfort:    { imya: "Анатомическая подушка увеличенной комфортности", razmer: "150 × 80 см", ves: "около 3 кг", cena: 3000 },
  premium:    { imya: "Подушка Premium", razmer: "160 × 90 см", cena: 5000 },
  obnimashka: { imya: "Подушка-обнимашка", razmer: "150 × 45 см", cena: 1800 },
  babochka:   { imya: "Подушка-бабочка", cena: 1500 },
  kormlenie:  { imya: "Подушка для кормления", cena: 1500 },
};
// Расцветки и их фото — в foto.js, его собирает sait/foto.py.
