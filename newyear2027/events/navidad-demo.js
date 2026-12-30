/* Navidad en familia: demo. Se abre con navidad.html
   Todo inventado. Para una familia real: copiar este archivo, cambiar slug, textos, fecha, familia y platos.

   Regalos y Mercado Libre Afiliados:
   - Cada deseo tiene q (palabras de búsqueda). Sin link propio abre una búsqueda en la tienda del país (sin comisión).
   - Para cobrar comisión: generar el link del producto en el panel de Afiliados de Mercado Libre y pegarlo en
     links: { AR: "https://..." }. Con affiliate.ml = true aparece el aviso legal debajo de las listas.
   - Amazon (EE. UU.): amazonTags: { US: "tu-tag-20" } y la búsqueda ya sale con el tag. */
window.XMAS = {
  slug: "navidad-demo", demo: true,
  country: "AR", detectCountry: true, amazonTags: {},
  affiliate: { ml: false },                     // true cuando los links de los deseos sean de afiliado
  start: "2026-12-24T21:00:00-03:00",          // Nochebuena; la cuenta regresiva usa esta hora
  theme: "snow",                                // "snow" (Nochebuena con nieve) o "summer"
  venue: { en: "Grandma Rosa's house", es: "Casa de la abuela Rosa" },
  map: "https://www.google.com/maps/search/?api=1&query=Av.+de+Mayo+1234+Buenos+Aires",
  address: "Av. de Mayo 1234, Buenos Aires",
  text: {
    en: { family: "The García family", title: "Christmas at Grandma's", intro: "This year nobody gets socks. Everyone asks for the gift they want (with its link), nobody knows whose it is, and the Secret Friend reveals it.",
      when: "Dec 24 · 9 pm", budget: "Up to $30" },
    es: { family: "Familia García", title: "Navidad en lo de la abuela", intro: "Este año nadie recibe medias. Cada uno pide el regalo que quiere, con su link; nadie sabe de quién es cada uno hasta que el amigo invisible lo revela.",
      when: "24 de diciembre · 21 h", budget: "Hasta $30.000" },
  },
  // La familia y lo que pidió cada uno (en una familia real lo cargan ellos desde la página). Nadie ve de quién es cada deseo:
  // aparece recién en el link del amigo invisible. kid: true = carta a Papá Noel. img: assets/gifts/<img>.jpg
  members: [
    { id: "rosa", name: "Abuela Rosa", emoji: "👵", color: "#f3c9b8", wish: [
      { id: "manta", img: "blanket", price: 38000, en: "Knitted throw blanket", es: "Manta tejida", q: { es: "manta tejida", en: "knitted throw blanket" } },
      { id: "lampara", img: "light", price: 22000, en: "Little night lamp", es: "Lámpara de noche", q: { es: "lampara de noche led", en: "cute night lamp" } },
      { id: "velas", img: "w-candles", price: 15000, en: "Candles and holders", es: "Candelabros y velas", q: { es: "candelabro vela", en: "candle holders" } },
      { id: "libros", img: "books", price: 25000, en: "Novels to read in the garden", es: "Novelas para leer en el jardín", q: { es: "libro novela", en: "novel book" } } ] },
    { id: "mama", name: "Mamá", emoji: "👩", color: "#f5d6e0", wish: [
      { id: "instax", img: "camera", price: 135000, en: "Instant camera", es: "Cámara instantánea", q: { es: "camara instax mini", en: "instax mini camera" } },
      { id: "cafe", img: "w-espresso", price: 120000, en: "Espresso machine", es: "Cafetera espresso", q: { es: "cafetera espresso", en: "espresso machine" } },
      { id: "cuadernos", img: "k-journals", price: 14000, en: "Linen notebooks", es: "Cuadernos de tela", q: { es: "cuaderno tapa tela", en: "linen notebook set" } },
      { id: "mochila", img: "bag", price: 60000, en: "Leather backpack", es: "Mochila de cuero", q: { es: "mochila cuero mujer", en: "leather backpack women" } } ] },
    { id: "papa", name: "Papá", emoji: "👨", color: "#cfe3d4", wish: [
      { id: "tocadiscos", img: "w-turntable", price: 180000, en: "Record player", es: "Tocadiscos", q: { es: "tocadiscos", en: "record player" } },
      { id: "cuchillos", img: "w-knives", price: 45000, en: "Knife set for the grill", es: "Set de cuchillos para el asado", q: { es: "set cuchillos asado", en: "knife block set" } },
      { id: "tabla", img: "w-board", price: 18000, en: "Wooden board", es: "Tabla de madera", q: { es: "tabla de picar madera", en: "wooden cutting board" } },
      { id: "olla", img: "w-oven", price: 90000, en: "Cast iron pot", es: "Olla de hierro", q: { es: "olla de hierro fundido", en: "cast iron dutch oven" } } ] },
    { id: "sofi", name: "Sofi", emoji: "👧", age: 14, color: "#d9cff3", wish: [
      { id: "rollers", img: "k-skates", price: 75000, en: "Roller skates", es: "Rollers", q: { es: "patines rollers quad", en: "roller skates" } },
      { id: "ukelele", img: "k-ukulele", price: 40000, en: "Ukulele", es: "Ukelele", q: { es: "ukelele soprano", en: "soprano ukulele" } },
      { id: "acuarelas", img: "k-paints", price: 16000, en: "Watercolor set", es: "Acuarelas", q: { es: "set acuarelas", en: "watercolor paint set" } } ] },
    { id: "nico", name: "Nico", emoji: "🧒", age: 7, kid: true, color: "#cbe6f2", wish: [
      { id: "dino", img: "k-raptor", price: 20000, en: "A really big T. rex", es: "Un T. rex bien grande", q: { es: "dinosaurio t rex juguete", en: "t rex toy" } },
      { id: "tren", img: "k-train", price: 48000, en: "Wooden train", es: "Tren de madera", q: { es: "tren de madera juguete", en: "wooden train set" } },
      { id: "pelota", img: "k-soccer", price: 18000, en: "Soccer ball", es: "Pelota de fútbol", q: { es: "pelota futbol numero 4", en: "kids soccer ball" } },
      { id: "burbujas", img: "k-bubbles", price: 9000, en: "Giant bubbles", es: "Burbujero gigante", q: { es: "burbujero gigante", en: "giant bubble wand" } } ] },
    { id: "marta", name: "Tía Marta", emoji: "👩‍🦰", color: "#fbe3bf", wish: [
      { id: "copas", img: "w-glasses", price: 30000, en: "Wine glasses", es: "Copas de vino", q: { es: "copas de vino cristal", en: "wine glasses set" } },
      { id: "toallas", img: "w-towels", price: 28000, en: "Soft towels", es: "Toallas suaves", q: { es: "juego de toallas", en: "bath towel set" } },
      { id: "gorro", img: "hat", price: 12000, en: "Knitted hat", es: "Gorro tejido", q: { es: "gorro tejido", en: "knit beanie" } } ] },
    { id: "juan", name: "Tío Juan", emoji: "🧔", color: "#e4dccb", wish: [
      { id: "valija", img: "w-suitcase", price: 95000, en: "Weekend suitcase", es: "Valija para escapadas", q: { es: "valija carry on", en: "carry on suitcase" } },
      { id: "jarrones", img: "w-vases", price: 26000, en: "Ceramic vases", es: "Jarrones de cerámica", q: { es: "jarron ceramica", en: "ceramic vase" } },
      { id: "lupa", img: "k-lens", price: 11000, en: "Brass magnifier", es: "Lupa de bronce", q: { es: "lupa bronce", en: "brass magnifying glass" } } ] },
  ],
  // Cena a la canasta: cat = sección, n = cuántas personas pueden llevar ese plato
  dishes: [
    { id: "vitel", cat: "start", n: 1, en: "Vitel toné", es: "Vitel toné" },
    { id: "rusa", cat: "start", n: 1, en: "Russian salad", es: "Ensalada rusa" },
    { id: "matambre", cat: "start", n: 1, en: "Stuffed flank roll", es: "Matambre arrollado" },
    { id: "pionono", cat: "start", n: 1, en: "Savory roulade", es: "Pionono salado" },
    { id: "lechon", cat: "main", n: 1, en: "Roast pork", es: "Lechón" },
    { id: "pollo", cat: "main", n: 1, en: "Roast chicken", es: "Pollo al horno" },
    { id: "papas", cat: "side", n: 1, en: "Potatoes", es: "Papas al horno" },
    { id: "verde", cat: "side", n: 1, en: "Green salad", es: "Ensalada verde" },
    { id: "pan", cat: "side", n: 1, en: "Bread", es: "Pan" },
    { id: "pandulce", cat: "dessert", n: 2, en: "Panettone", es: "Pan dulce" },
    { id: "turron", cat: "dessert", n: 1, en: "Nougat and candied nuts", es: "Turrones y garrapiñadas" },
    { id: "helado", cat: "dessert", n: 1, en: "Ice cream", es: "Helado" },
    { id: "sidra", cat: "drink", n: 2, en: "Cider", es: "Sidra" },
    { id: "vino", cat: "drink", n: 2, en: "Wine", es: "Vino" },
    { id: "gaseosa", cat: "drink", n: 2, en: "Sodas", es: "Gaseosas" },
    { id: "hielo", cat: "extra", n: 1, en: "Ice (lots)", es: "Hielo (mucho)" },
    { id: "vasos", cat: "extra", n: 1, en: "Cups and napkins", es: "Vasos y servilletas" },
  ],
  // Reservas inventadas para que la demo no arranque vacía
  seed: {
    dishes: [{ id: "vitel", name: "Tía Marta" }, { id: "pandulce", name: "Abuela Rosa" }, { id: "sidra", name: "Tío Juan" }, { id: "lechon", name: "Papá" }],
    rsvp: [{ name: "Abuela Rosa", going: "yes", count: 1 }, { name: "Mamá", going: "yes", count: 1 }, { name: "Papá", going: "yes", count: 1 }, { name: "Sofi", going: "yes", count: 1 },
      { name: "Nico", going: "yes", count: 1 }, { name: "Tía Marta", going: "yes", count: 2 }, { name: "Tío Juan", going: "yes", count: 2 }],
  },
  santa: { avoid: "Mamá - Papá\nTía Marta - Tío Juan" },
};
