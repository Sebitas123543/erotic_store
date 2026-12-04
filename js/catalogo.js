const PRODUCTS = [
  /* ============ LENCERÍA (129 productos) ============ */
  { ref: "PR-001", cat: "lenceria", name: "Erotic Lenceria",       desc: "La mejor calidad para tu cuerpo",  price: "$65.000",  img: "/assets/images/lenceria/1.jpg", tag: "Nuevo" },
  { ref: "PR-002", cat: "lenceria", name: "Body Encaje Azul Rey",          desc: "Encaje floral con escote halter y arneses con liguero",            price: "$65.000",  img: "/assets/images/lenceria/2.jpg" },
  { ref: "PR-003", cat: "lenceria", name: "Conjunto Encaje Turquesa",      desc: "Top de encaje con escote pronunciado y tanga a juego con liguero",       price: "$65.000",  img: "/assets/images/lenceria/3.jpg", tag: "Top" },
  { ref: "PR-004", cat: "lenceria", name: "Body Encaje Rojo",       desc: "Encaje con arnés cruzado en el torso y liguero desmontable",          price: "$65.000",  img: "/assets/images/lenceria/4.jpg" },
  { ref: "PR-005", cat: "lenceria", name: "Conjunto Encaje Lila",       desc: "Top choker y falda corta de encaje con liguero",              price: "$65.000",  img: "/assets/images/lenceria/5.jpg" },
  { ref: "PR-006", cat: "lenceria", name: "Conjunto Encaje Vino",             desc: "Top halter y falda corta de encaje con liguero",         price: "$65.000",  img: "/assets/images/lenceria/6.jpg", tag: "Top" },
  { ref: "PR-007", cat: "lenceria", name: "Conjunto Encaje Menta",             desc: "Top strappy y falda corta de encaje con liguero",              price: "$65.000",  img: "/assets/images/lenceria/7.jpg" },
  { ref: "PR-008", cat: "lenceria", name: "Conjunto Encaje Blanco",         desc: "Top choker y falda corta de encaje con liguero",                   price: "$65.000",  img: "/assets/images/lenceria/8.jpg" },
  { ref: "PR-009", cat: "lenceria", name: "Babydoll Malla Roja",              desc: "Malla semitransparente con copas de encaje y tanga incluida",                 price: "$65.000",  img: "/assets/images/lenceria/9.jpg" },
  { ref: "PR-010", cat: "lenceria", name: "Body Encaje Negro",            desc: "Encaje con arnés geométrico en la cintura y liguero",                price: "$65.000",  img: "/assets/images/lenceria/10.jpg" },
  { ref: "PR-011", cat: "lenceria", name: "Conjunto Arnés Rojo",        desc: "Tiras satinadas tipo arnés con copas triangulares y liguero",             price: "$65.000",  img: "/assets/images/lenceria/11.jpg" },
  { ref: "PR-012", cat: "lenceria", name: "Conjunto Encaje y Malla Vino",     desc: "Top de malla con encaje y tanga con liguero a juego",                  price: "$65.000",  img: "/assets/images/lenceria/12.jpg" },
  { ref: "PR-013", cat: "lenceria", name: "Body Encaje Rojo",         desc: "Encaje floral con escote profundo y liguero desmontable",            price: "$65.000",  img: "/assets/images/lenceria/13.jpg", tag: "Nuevo" },
  { ref: "PR-014", cat: "lenceria", name: "Conjunto Encaje Lila",         desc: "Top con tirantes finos y tanga de encaje con liguero",                 price: "$65.000",  img: "/assets/images/lenceria/14.jpg" },
  { ref: "PR-015", cat: "lenceria", name: "Conjunto Encaje Negro",               desc: "Top y falda corta de encaje con liguero",                price:"$65000",  img:"/assets/images/lenceria/15.jpg" },
  { ref: "PR-016", cat: "lenceria", name: "Conjunto Encaje Negro",              desc: "Top strappy y falda de encaje con liguero",            price:"$65000",  img:"/assets/images/lenceria/16.jpg" },
  { ref: "PR-017", cat: "lenceria", name: "Conjunto Arnés Rojo",              desc: "Top triangular con arnés de tiras y tanga a juego con liguero",             price: "$65.000",  img: "/assets/images/lenceria/17.jpg" },
  { ref: "PR-018", cat: "lenceria", name: "Conjunto Encaje Azul",           desc: "Top y falda corta de encaje con liguero",              price: "$65.000",  img: "/assets/images/lenceria/18.jpg" },
  { ref: "PR-019", cat: "lenceria", name: "Body Malla Negra",         desc: "Malla transparente con arneses cruzados en el torso",               price: "$65.000",  img: "/assets/images/lenceria/19.jpg" },
  { ref: "PR-020", cat: "lenceria", name: "Body Encaje Negro",               desc: "Escote profundo en V con encaje y tanga integrada",                  price: "$65.000",  img: "/assets/images/lenceria/20.jpg" },
  { ref: "PR-021", cat: "lenceria", name: "Conjunto Encaje Rojo",       desc: "Top con choker y tanga de encaje con liguero",                  price: "$65.000",  img: "/assets/images/lenceria/21.jpg" },
  { ref: "PR-022", cat: "lenceria", name: "Conjunto Encaje Rojo Manga Larga",            desc: "Top de encaje con mangas largas y short a juego con liguero",               price: "$65.000",  img: "/assets/images/lenceria/22.jpg" },
  { ref: "PR-023", cat: "lenceria", name: "Conjunto Encaje Azul Manga Larga",           desc: "Top de encaje con mangas largas y short con liguero",          price: "$65.000",  img: "/assets/images/lenceria/23.jpg" },
  { ref: "PR-024", cat: "lenceria", name: "Conjunto Encaje Vino Manga Larga",       desc: "Top de encaje con mangas largas y short con liguero",                 price: "$65.000",  img: "/assets/images/lenceria/24.jpg", tag: "Top" },
  { ref: "PR-025", cat: "lenceria", name: "Conjunto Encaje Negro Manga Larga",          desc: "Top de encaje con mangas transparentes y falda corta con liguero",                 price: "$65.000",  img: "/assets/images/lenceria/25.jpg" },
  { ref: "PR-026", cat: "lenceria", name: "Conjunto Encaje Rojo",        desc: "Top con choker y tanga de encaje con liguero",           price: "$65.000",  img: "/assets/images/lenceria/26.jpg" },
  { ref: "PR-027", cat: "lenceria", name: "Conjunto Encaje Negro",              desc: "Top y falda corta de encaje con liguero",                price: "$65.000",  img: "/assets/images/lenceria/27.jpg" },
  { ref: "PR-028", cat: "lenceria", name: "Conjunto Encaje Rojo",               desc: "Top y tanga de encaje con tiras cruzadas",                 price: "$65.000",  img: "/assets/images/lenceria/28.jpg" },
  { ref:"PR-029", cat: "lenceria", name: "Conjunto Encaje Rosa Manga Larga",          desc: "Top de encaje con mangas y short a juego con liguero",                     price: "$65.000",  img: "/assets/images/lenceria/29.jpg" },
  { ref:"PR-030", cat:"lenceria", name:"Conjunto Satinado Rosa",        desc:"Top y tanga en satén brillante con detalle de arnés",               price:"$65.000",  img: "/assets/images/lenceria/30.jpg" },
  { ref: "PR-031", cat: "lenceria", name: "Conjunto Charol Negro",    desc: "Top y tanga en charol brillante con tiras tipo arnés",               price: "$65.000 ",  img: "/assets/images/lenceria/31.jpg", tag: "Nuevo" },
  { ref: "PR-032", cat: "lenceria", name: "Conjunto Arnés Vino",       desc: "Top de encaje con arnés de tiras cruzadas y liguero",                 price: "$65.000 ",  img: "/assets/images/lenceria/32.jpg" },
  { ref: "PR-033", cat: "lenceria", name: "Conjunto Arnés Turquesa",              desc: "Top halter con arnés geométrico de tiras y liguero",                   price: "$65.000 ",  img: "/assets/images/lenceria/33.jpg" },
  { ref: "PR-034", cat: "lenceria", name: "Babydoll Encaje Blanco",         desc: "Vestido corto de encaje transparente con tanga incluida",                      price: "$65.000 ",  img: "/assets/images/lenceria/34.jpg" },
  { ref: "PR-035", cat: "lenceria", name: "Body Cuero Negro",         desc: "Body estilo cuero vinil con recortes y tiras cruzadas",                     price: "$65.000 ",  img: "/assets/images/lenceria/35.jpg" },
  { ref: "PR-037", cat: "lenceria", name: "Body Arnés Negro", desc: "Escote en V con tiras tipo arnés y liguero", price: "$65.000", img: "/assets/images/lenceria/37.jpg" },
  { ref: "PR-038", cat: "lenceria", name: "Body Encaje Negro Transparente", desc: "Encaje transparente con mangas y liguero a juego", price: "$65.000", img: "/assets/images/lenceria/38.jpg" },
  { ref: "PR-039", cat: "lenceria", name: "Conjunto Encaje Rosa con Arnés", desc: "Top de encaje con arnés de tiras y tanga con liguero", price: "$65.000", img: "/assets/images/lenceria/39.jpg" },
  { ref: "PR-040", cat: "lenceria", name: "Conjunto Encaje Café", desc: "Top y tanga de encaje con arnés de tiras y liguero", price: "$65.000", img: "/assets/images/lenceria/40.jpg" },
  { ref: "PR-041", cat: "lenceria", name: "Body Encaje Negro con Arnés", desc: "Encaje con choker y tiras cruzadas en la cintura", price: "$65.000", img: "/assets/images/lenceria/41.jpg" },
  { ref: "PR-042", cat: "lenceria", name: "Conjunto Arnés Rojo", desc: "Top triangular con arnés de tiras y tanga con liguero", price: "$65.000", img: "/assets/images/lenceria/42.jpg" },
  { ref: "PR-043", cat: "lenceria", name: "Conjunto Arnés Negro", desc: "Top y tanga con arnés geométrico de tiras", price: "$65.000", img: "/assets/images/lenceria/43.jpg" },
  { ref: "PR-044", cat: "lenceria", name: "Conjunto Arnés Fucsia", desc: "Top halter con arnés de tiras y liguero a juego", price: "$65.000", img: "/assets/images/lenceria/44.jpg" },
  { ref: "PR-045", cat: "lenceria", name: "Conjunto Encaje Celeste", desc: "Top de encaje con falda corta y liguero", price: "$65.000", img: "/assets/images/lenceria/45.jpg" },
  { ref: "PR-046", cat: "lenceria", name: "Conjunto Encaje Negro Manga Corta", desc: "Top de manga corta con tanga de tiras a juego", price: "$65.000", img: "/assets/images/lenceria/46.jpg" },
  { ref: "PR-047", cat: "lenceria", name: "Conjunto Encaje Azul Rey", desc: "Top y tanga de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/47.jpg", tag: "Top" },
  { ref: "PR-048", cat: "lenceria", name: "Conjunto Encaje Blanco", desc: "Top y tanga de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/48.jpg" },
  { ref: "PR-049", cat: "lenceria", name: "Body Malla Negra con Capa", desc: "Body de malla transparente con capa larga a juego", price: "$65.000", img: "/assets/images/lenceria/49.jpg" },
  { ref: "PR-050", cat: "lenceria", name: "Conjunto Malla Blanca Hombros Caídos", desc: "Top de hombros caídos en malla con tanga", price: "$65.000", img: "/assets/images/lenceria/50.jpg" },
  { ref: "PR-051", cat: "lenceria", name: "Conjunto Encaje Negro", desc: "Top y tanga de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/51.jpg" },
  { ref: "PR-052", cat: "lenceria", name: "Conjunto Liso Blanco", desc: "Top y tanga en tela lisa suave con tirantes finos", price: "$65.000", img: "/assets/images/lenceria/52.jpg" },
  { ref: "PR-053", cat: "lenceria", name: "Conjunto Encaje Amarillo", desc: "Top y tanga de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/53.jpg" },
  { ref: "PR-054", cat: "lenceria", name: "Conjunto Encaje Perla", desc: "Top con lazo y tanga de encaje a juego", price: "$65.000", img: "/assets/images/lenceria/54.jpg" },
  { ref: "PR-055", cat: "lenceria", name: "Conjunto Encaje Rojo con Arnés", desc: "Top con choker y tanga de encaje con arnés", price: "$65.000", img: "/assets/images/lenceria/55.jpg" },
  { ref: "PR-056", cat: "lenceria", name: "Conjunto Encaje Menta", desc: "Top y tanga de encaje suave con liguero", price: "$65.000", img: "/assets/images/lenceria/56.jpg" },
  { ref: "PR-057", cat: "lenceria", name: "Bata Encaje Roja", desc: "Bata larga de encaje transparente con tanga incluida", price: "$65.000", img: "/assets/images/lenceria/57.jpg" },
  { ref: "PR-058", cat: "lenceria", name: "Bata Encaje Negra", desc: "Bata larga de encaje transparente con tanga incluida", price: "$65.000", img: "/assets/images/lenceria/58.jpg" },
  { ref: "PR-059", cat: "lenceria", name: "Conjunto Malla Negra", desc: "Top y tanga de malla con tiras tipo arnés", price: "$65.000", img: "/assets/images/lenceria/59.jpg" },
  { ref: "PR-060", cat: "lenceria", name: "Conjunto Malla Negra a Lunares", desc: "Top y tanga de malla a lunares con liguero", price: "$65.000", img: "/assets/images/lenceria/60.jpg" },
  { ref: "PR-061", cat: "lenceria", name: "Conjunto Encaje Rojo", desc: "Top y tanga de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/61.jpg" },
  { ref: "PR-062", cat: "lenceria", name: "Conjunto Satinado Azul", desc: "Top y tanga en satén con detalle de mariposa", price: "$65.000", img: "/assets/images/lenceria/62.jpg" },
  { ref: "PR-063", cat: "lenceria", name: "Bata Encaje Blanca", desc: "Bata larga de encaje transparente con tanga incluida", price: "$65.000", img: "/assets/images/lenceria/63.jpg", tag: "Nuevo" },
  { ref: "PR-064", cat: "lenceria", name: "Conjunto Encaje Negro con Arnés", desc: "Top de encaje con tanga y arnés de tiras con liguero", price: "$65.000", img: "/assets/images/lenceria/64.jpg" },
  { ref: "PR-065", cat: "lenceria", name: "Conjunto Arnés Negro", desc: "Top cruzado con tiras tipo arnés y liguero", price: "$65.000", img: "/assets/images/lenceria/65.jpg" },
  { ref: "PR-066", cat: "lenceria", name: "Conjunto Arnés Negro", desc: "Top y tanga con arnés geométrico y liguero", price: "$65.000", img: "/assets/images/lenceria/66.jpg" },
  { ref: "PR-067", cat: "lenceria", name: "Conjunto Encaje Negro con Falda", desc: "Top y falda corta de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/67.jpg" },
  { ref: "PR-068", cat: "lenceria", name: "Conjunto Metalizado Rojo", desc: "Top metalizado con borlas y tanga con liguero", price: "$65.000", img: "/assets/images/lenceria/68.jpg" },
  { ref: "PR-069", cat: "lenceria", name: "Conjunto Encaje Negro Talla Grande", desc: "Top y short a cuadros con liguero, talla plus", price: "$65.000", img: "/assets/images/lenceria/69.jpg" },
  { ref: "PR-070", cat: "lenceria", name: "Conjunto Encaje Negro Talla Grande", desc: "Top y short de encaje con liguero, talla plus", price: "$65.000", img: "/assets/images/lenceria/70.jpg" },
  { ref: "PR-071", cat: "lenceria", name: "Conjunto Encaje Rojo", desc: "Top y tanga de encaje simple con liguero", price: "$65.000", img: "/assets/images/lenceria/71.jpg" },
  { ref: "PR-072", cat: "lenceria", name: "Body Encaje Lila", desc: "Encaje floral con liguero a juego", price: "$65.000", img: "/assets/images/lenceria/72.jpg" },
  { ref: "PR-073", cat: "lenceria", name: "Conjunto Arnés Rayado Blanco y Negro", desc: "Top y tanga a rayas con arnés de tiras", price: "$65.000", img: "/assets/images/lenceria/73.jpg" },
  { ref: "PR-074", cat: "lenceria", name: "Babydoll Malla Roja", desc: "Vestido corto de malla con volantes", price: "$65.000", img: "/assets/images/lenceria/74.jpg" },
  { ref: "PR-075", cat: "lenceria", name: "Conjunto Encaje Rojo con Arnés", desc: "Top con choker y tanga de encaje con arnés", price: "$65.000", img: "/assets/images/lenceria/75.jpg" },
  { ref: "PR-076", cat: "lenceria", name: "Conjunto Malla Roja con Falda", desc: "Top y falda corta de malla transparente con liguero", price: "$65.000", img: "/assets/images/lenceria/76.jpg" },
  { ref: "PR-077", cat: "lenceria", name: "Conjunto Encaje Rojo", desc: "Top y tanga de encaje fino con liguero", price: "$65.000", img: "/assets/images/lenceria/77.jpg" },
  { ref: "PR-078", cat: "lenceria", name: "Conjunto Encaje Vino", desc: "Top y tanga de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/78.jpg", tag: "Top" },
  { ref: "PR-079", cat: "lenceria", name: "Conjunto Encaje Rojo con Arnés", desc: "Top con choker y tanga de encaje con arnés", price: "$65.000", img: "/assets/images/lenceria/79.jpg" },
  { ref: "PR-080", cat: "lenceria", name: "Conjunto Encaje Vino", desc: "Top y tanga de encaje con tiras cruzadas", price: "$65.000", img: "/assets/images/lenceria/80.jpg" },
  { ref: "PR-081", cat: "lenceria", name: "Babydoll Malla Negra", desc: "Vestido corto de malla transparente con lazo", price: "$65.000", img: "/assets/images/lenceria/81.jpg" },
  { ref: "PR-082", cat: "lenceria", name: "Conjunto Arnés Negro", desc: "Top y tanga de encaje fino con arnés y liguero", price: "$65.000", img: "/assets/images/lenceria/82.jpg" },
  { ref: "PR-083", cat: "lenceria", name: "Conjunto Encaje Blanco", desc: "Top y tanga de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/83.jpg" },
  { ref: "PR-084", cat: "lenceria", name: "Conjunto Encaje Negro con Medias", desc: "Top y tanga de encaje con medias altas a juego", price: "$65.000", img: "/assets/images/lenceria/84.jpg" },
  { ref: "PR-085", cat: "lenceria", name: "Conjunto Encaje Rojo con Medias", desc: "Top y tanga de encaje con medias altas a juego", price: "$65.000", img: "/assets/images/lenceria/85.jpg" },
  { ref: "PR-086", cat: "lenceria", name: "Conjunto Arnés Azul", desc: "Top y tanga con arnés de tiras cruzadas", price: "$65.000", img: "/assets/images/lenceria/86.jpg" },
  { ref: "PR-087", cat: "lenceria", name: "Conjunto Malla Azul con Falda", desc: "Top de malla transparente y falda corta con liguero", price: "$65.000", img: "/assets/images/lenceria/87.jpg" },
  { ref: "PR-088", cat: "lenceria", name: "Conjunto Encaje Fucsia", desc: "Top halter de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/88.jpg" },
  { ref: "PR-089", cat: "lenceria", name: "Conjunto Encaje Lila", desc: "Top y tanga de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/89.jpg" },
  { ref: "PR-090", cat: "lenceria", name: "Conjunto Encaje Lila", desc: "Top halter de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/90.jpg" },
  { ref: "PR-091", cat: "lenceria", name: "Body Arnés Blanco", desc: "Escote en V con tiras tipo arnés y liguero", price: "$65.000", img: "/assets/images/lenceria/91.jpg" },
  { ref: "PR-092", cat: "lenceria", name: "Body Malla Roja", desc: "Malla transparente con liguero a juego", price: "$65.000", img: "/assets/images/lenceria/92.jpg" },
  { ref: "PR-093", cat: "lenceria", name: "Conjunto Arnés Rosa", desc: "Top y tanga con tiras cruzadas tipo arnés", price: "$65.000", img: "/assets/images/lenceria/93.jpg" },
  { ref: "PR-094", cat: "lenceria", name: "Conjunto Arnés Lila", desc: "Top y tanga de encaje con arnés de tiras", price: "$65.000", img: "/assets/images/lenceria/94.jpg" },
  { ref: "PR-095", cat: "lenceria", name: "Body Encaje Blanco", desc: "Escote profundo de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/95.jpg" },
  { ref: "PR-096", cat: "lenceria", name: "Conjunto Arnés Azul Rey", desc: "Top y tanga con arnés de tiras cruzadas", price: "$65.000", img: "/assets/images/lenceria/96.jpg" },
  { ref: "PR-097", cat: "lenceria", name: "Conjunto Encaje Rosa con Falda", desc: "Top y falda corta de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/97.jpg" },
  { ref: "PR-098", cat: "lenceria", name: "Conjunto Arnés Negro con Argollas", desc: "Top y tanga con arnés de argollas metálicas", price: "$65.000", img: "/assets/images/lenceria/98.jpg" },
  { ref: "PR-099", cat: "lenceria", name: "Babydoll Malla Blanca", desc: "Vestido corto de malla con vuelo y tanga", price: "$65.000", img: "/assets/images/lenceria/99.jpg" },
  { ref: "PR-100", cat: "lenceria", name: "Babydoll Malla Negra", desc: "Vestido corto de malla con vuelo y tanga", price: "$65.000", img: "/assets/images/lenceria/100.jpg" },
  { ref: "PR-101", cat: "lenceria", name: "Conjunto Malla Roja con Capa", desc: "Top de encaje con capa vaporosa y tanga", price: "$65.000", img: "/assets/images/lenceria/101.jpg" },
  { ref: "PR-102", cat: "lenceria", name: "Babydoll Encaje Azul", desc: "Vestido corto de encaje con tanga a juego", price: "$65.000", img: "/assets/images/lenceria/102.jpg" },
  { ref: "PR-103", cat: "lenceria", name: "Body Malla Vino", desc: "Malla transparente con arnés y liguero", price: "$65.000", img: "/assets/images/lenceria/103.jpg" },
  { ref: "PR-104", cat: "lenceria", name: "Conjunto Arnés Fucsia", desc: "Top halter con arnés geométrico de tiras", price: "$65.000", img: "/assets/images/lenceria/104.jpg" },
  { ref: "PR-105", cat: "lenceria", name: "Conjunto Encaje Azul con Falda", desc: "Top y falda corta de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/105.jpg" },
  { ref: "PR-106", cat: "lenceria", name: "Conjunto Encaje Vino con Falda", desc: "Top y falda corta de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/106.jpg" },
  { ref: "PR-107", cat: "lenceria", name: "Conjunto Malla Negra con Falda", desc: "Top y falda corta de malla transparente con liguero", price: "$65.000", img: "/assets/images/lenceria/107.jpg" },
  { ref: "PR-108", cat: "lenceria", name: "Conjunto Encaje Blanco con Shorts", desc: "Top y short de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/108.jpg" },
  { ref: "PR-109", cat: "lenceria", name: "Conjunto Encaje Rojo", desc: "Top y tanga de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/109.jpg" },
  { ref: "PR-110", cat: "lenceria", name: "Conjunto Encaje Vino", desc: "Top y tanga de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/110.jpg" },
  { ref: "PR-111", cat: "lenceria", name: "Conjunto Arnés Vino", desc: "Top y tanga con arnés de tiras cruzadas", price: "$65.000", img: "/assets/images/lenceria/111.jpg" },
  { ref: "PR-112", cat: "lenceria", name: "Body Malla Roja", desc: "Malla transparente con liguero a juego", price: "$65.000", img: "/assets/images/lenceria/112.jpg" },
  { ref: "PR-113", cat: "lenceria", name: "Body Malla Negra", desc: "Malla transparente con liguero a juego", price: "$65.000", img: "/assets/images/lenceria/113.jpg" },
  { ref: "PR-114", cat: "lenceria", name: "Conjunto Arnés Azul", desc: "Top y tanga con arnés circular de tiras", price: "$65.000", img: "/assets/images/lenceria/114.jpg" },
  { ref: "PR-115", cat: "lenceria", name: "Conjunto Encaje Rojo con Falda", desc: "Top y falda corta de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/115.jpg" },
  { ref: "PR-116", cat: "lenceria", name: "Conjunto Encaje Blanco y Negro con Arnés", desc: "Top de hombros con arnés y tanga a juego", price: "$65.000", img: "/assets/images/lenceria/116.jpg" },
  { ref: "PR-117", cat: "lenceria", name: "Conjunto Encaje Blanco con Arnés", desc: "Top y falda corta de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/117.jpg" },
  { ref: "PR-118", cat: "lenceria", name: "Conjunto Encaje Rojo con Falda", desc: "Top y falda corta de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/118.jpg" },
  { ref: "PR-119", cat: "lenceria", name: "Conjunto Arnés Negro", desc: "Top y tanga con arnés de tiras cruzadas", price: "$65.000", img: "/assets/images/lenceria/119.jpg" },
  { ref: "PR-120", cat: "lenceria", name: "Conjunto Arnés Negro", desc: "Top y tanga con arnés en forma de V", price: "$65.000", img: "/assets/images/lenceria/120.jpg" },
  { ref: "PR-121", cat: "lenceria", name: "Conjunto Arnés Blanco", desc: "Top y tanga con arnés de tiras cruzadas", price: "$65.000", img: "/assets/images/lenceria/121.jpg" },
  { ref: "PR-122", cat: "lenceria", name: "Conjunto Bikini Bandera Americana", desc: "Bikini con estampado de bandera y liguero", price: "$65.000", img: "/assets/images/lenceria/122.jpg" },
  { ref: "PR-123", cat: "lenceria", name: "Conjunto Bikini Tricolor", desc: "Bikini tricolor con tiras y liguero", price: "$65.000", img: "/assets/images/lenceria/123.jpg" },
  { ref: "PR-124", cat: "lenceria", name: "Conjunto Encaje Verde Militar", desc: "Top y tanga de encaje con arnés y liguero", price: "$65.000", img: "/assets/images/lenceria/124.jpg" },
  { ref: "PR-125", cat: "lenceria", name: "Conjunto Encaje Rosa", desc: "Top y tanga de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/125.jpg" },
  { ref: "PR-126", cat: "lenceria", name: "Conjunto Encaje Blanco", desc: "Top y tanga de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/126.jpg" },
  { ref: "PR-127", cat: "lenceria", name: "Vestido Encaje Rosa", desc: "Vestido corto transparente con liguero a juego", price: "$65.000", img: "/assets/images/lenceria/127.jpg" },
  { ref: "PR-128", cat: "lenceria", name: "Vestido Encaje Blanco", desc: "Vestido corto de encaje con liguero", price: "$65.000", img: "/assets/images/lenceria/128.jpg", tag: "Top" },
  { ref: "PR-129", cat: "lenceria", name: "POR DEFINIR", desc: "POR DEFINIR", price: "$65.000", img: "/assets/images/lenceria/129.jpg" },

  /* ============ DISFRACES (45 productos) ============ */
  { ref: "DF-001", cat: "disfraces", name: "Disfraz Colegiala Verde",         desc: "Blusa de tul, corset de charol, falda verde de cuadros y moño",    price: "$90.000",  img: "assets/images/disfraces/2.jpg" },
  { ref: "DF-002", cat: "disfraces", name: "Disfraz Trébol de la Suerte",     desc: "Top de terciopelo verde, delantal de cuadros y diadema de tréboles", price: "$90.000", img: "assets/images/disfraces/3.jpg" },
  { ref: "DF-003", cat: "disfraces", name: "Disfraz Conejita Rosa",           desc: "Body de terciopelo rosa, orejas, cola, ligueros y mangas de encaje", price: "$90.000", img: "assets/images/disfraces/4.jpg" },
  { ref: "DF-004", cat: "disfraces", name: "Disfraz Secretaria",              desc: "Chaleco de charol, corbata roja, falda negra, gafas y ligas",      price: "$90.000",  img: "assets/images/disfraces/5.jpg" },
  { ref: "DF-005", cat: "disfraces", name: "Disfraz Enfermera Blanca",        desc: "Top con cruz, falda, cofia, mangas de tul y ligas rojas",          price: "$90.000",  img: "assets/images/disfraces/6.jpg", tag: "Top" },
  { ref: "DF-006", cat: "disfraces", name: "Disfraz Mucama Francesa",         desc: "Top y mangas de tul, delantal de satín, cofia y ligas",            price: "$90.000",  img: "assets/images/disfraces/7.jpg" },
  { ref: "DF-007", cat: "disfraces", name: "Disfraz Princesa Azul y Amarillo", desc: "Top de encaje azul, falda de tul amarilla, diadema y cadenas",    price: "$90.000",  img: "assets/images/disfraces/8.jpg" },
  { ref: "DF-008", cat: "disfraces", name: "Disfraz Princesa Lila",           desc: "Conjunto de encaje lila con falda de tul, gargantilla y cadenas",  price: "$90.000",  img: "assets/images/disfraces/9.jpg" },
  { ref: "DF-009", cat: "disfraces", name: "Disfraz Princesa Lavanda",        desc: "Conjunto de encaje lavanda, falda de tul, gargantilla y cadenas",  price: "$90.000",  img: "assets/images/disfraces/10.jpg" },
  { ref: "DF-010", cat: "disfraces", name: "Disfraz Princesa Celeste",        desc: "Conjunto de encaje azul claro, falda de tul, diadema y cadenas",   price: "$90.000",  img: "assets/images/disfraces/11.jpg" },
  { ref: "DF-011", cat: "disfraces", name: "Disfraz Princesa Amarilla",       desc: "Conjunto de encaje amarillo con mangas, falda de tul y cadenas",   price: "$90.000",  img: "assets/images/disfraces/12.jpg" },
  { ref: "DF-012", cat: "disfraces", name: "Disfraz Conejita Negra",          desc: "Corset de charol, orejas, cola, ligueros y mangas de encaje",      price: "$90.000",  img: "assets/images/disfraces/13.jpg" },
  { ref: "DF-013", cat: "disfraces", name: "Disfraz Colegiala Tartán Rojo",   desc: "Top de cuadros, falda plisada roja, corbata, cuello y gafas",      price: "$90.000",  img: "assets/images/disfraces/14.jpg", tag: "Nuevo" },
  { ref: "DF-014", cat: "disfraces", name: "Disfraz Caperucita Roja Clásica", desc: "Capa roja, corset de charol, delantal de satín y falda de cuadros", price: "$90.000", img: "assets/images/disfraces/15.jpg" },
  { ref: "DF-015", cat: "disfraces", name: "Disfraz Vaquera Roja",            desc: "Sombrero rojo, pañuelo, top de encaje, chaps de vaca y cinturón",  price: "$90.000",  img: "assets/images/disfraces/16.jpg" },
  { ref: "DF-016", cat: "disfraces", name: "Disfraz Novia",                   desc: "Conjunto blanco de encaje, velo, mangas de tul y ligas",           price: "$90.000",  img: "assets/images/disfraces/17.jpg" },
  { ref: "DF-017", cat: "disfraces", name: "Disfraz Campesina Rosa",          desc: "Vestido floral rosa, delantal de satín, mangas de tul y cofia",    price: "$90.000",  img: "assets/images/disfraces/18.jpg" },
  { ref: "DF-018", cat: "disfraces", name: "Disfraz Vaquita Rosa",            desc: "Top y falda print vaca, bolero de charol, pañuelo y orejas",       price: "$90.000",  img: "assets/images/disfraces/19.jpg" },
  { ref: "DF-019", cat: "disfraces", name: "Disfraz Enfermera Cruz Roja",     desc: "Top con cruces, falda blanca con lazos, cofia y ligas rojas",      price: "$90.000",  img: "assets/images/disfraces/20.jpg" },
  { ref: "DF-020", cat: "disfraces", name: "Disfraz Enfermera Negra",         desc: "Top con cruces rojas, falda negra con lazos, cofia y ligas",       price: "$90.000",  img: "assets/images/disfraces/21.jpg" },
  { ref: "DF-021", cat: "disfraces", name: "Disfraz Colegiala Rojo y Blanco", desc: "Top negro, moño de cuadros, falda plisada y medias con ligueros",  price: "$90.000",  img: "assets/images/disfraces/22.jpg" },
  { ref: "DF-022", cat: "disfraces", name: "Disfraz Colegiala Turquesa",      desc: "Top negro, moño turquesa, falda plisada y medias con ligueros",    price: "$90.000",  img: "assets/images/disfraces/23.jpg" },
  { ref: "DF-023", cat: "disfraces", name: "Disfraz Colegiala Turquesa Blanco", desc: "Top blanco, moño turquesa, falda plisada y medias blancas",      price: "$90.000",  img: "assets/images/disfraces/24.jpg", tag: "Top" },
  { ref: "DF-024", cat: "disfraces", name: "Disfraz Colegiala Cuadros Rojos", desc: "Top blanco, moño de cuadros, falda plisada y medias blancas",      price: "$90.000",  img: "assets/images/disfraces/25.jpg" },
  { ref: "DF-025", cat: "disfraces", name: "Disfraz Policía Charol",          desc: "Enterizo de charol, gorra con placa, esposas, cadena y cinturón",  price: "$90.000",  img: "assets/images/disfraces/26.jpg" },
  { ref: "DF-026", cat: "disfraces", name: "Disfraz Militar Camuflado",       desc: "Enterizo camuflado, bandana, cinturón y top interior",             price: "$90.000",  img: "assets/images/disfraces/27.jpg" },
  { ref: "DF-027", cat: "disfraces", name: "Disfraz Mucama Negra",            desc: "Body de tul negro, delantal de satín, cofia y ligas blancas",      price: "$90.000",  img: "assets/images/disfraces/28.jpg" },
  { ref: "DF-028", cat: "disfraces", name: "Disfraz Princesa Azul Tul",       desc: "Blusa de tul azul, falda amarilla con lazos, moño y gargantilla",  price: "$90.000",  img: "assets/images/disfraces/29.jpg" },
  { ref: "DF-029", cat: "disfraces", name: "Disfraz Arlequina",               desc: "Enterizo de tul rojo y negro, arnés, mangas y ligas",              price: "$90.000",  img: "assets/images/disfraces/30.jpg" },
  { ref: "DF-030", cat: "disfraces", name: "Disfraz Conejita Body",           desc: "Body de charol negro, orejas, corbatín, muñequeras y medias de red", price: "$90.000", img: "assets/images/disfraces/31.jpg", tag: "Nuevo" },
  { ref: "DF-031", cat: "disfraces", name: "Disfraz Enfermera Transparente",  desc: "Vestido de tul con cruces, cofia, mangas y ligas rojas",           price: "$90.000",  img: "assets/images/disfraces/32.jpg" },
  { ref: "DF-032", cat: "disfraces", name: "Disfraz Vaca Lechera",            desc: "Top y falda print vaca, orejas, gargantilla con cascabel y ligas", price: "$90.000",  img: "assets/images/disfraces/33.jpg" },
  { ref: "DF-033", cat: "disfraces", name: "Disfraz Ejecutiva",               desc: "Vestido negro con cuello blanco de encaje, corbata, gafas y medias", price: "$90.000", img: "assets/images/disfraces/34.jpg" },
  { ref: "DF-034", cat: "disfraces", name: "Disfraz Aeromoza",                desc: "Top blanco con corbata, falda azul, visera con alas y ligas",      price: "$90.000",  img: "assets/images/disfraces/35.jpg" },
  { ref: "DF-035", cat: "disfraces", name: "Disfraz Policía Azul",            desc: "Top azul, falda negra, corbata, visera, gafas y medias de red",    price: "$90.000",  img: "assets/images/disfraces/36.jpg" },
  { ref: "DF-036", cat: "disfraces", name: "Disfraz Colegiala Rojo y Negro",  desc: "Top de tul negro, corbata y moños, falda plisada de cuadros",      price: "$90.000",  img: "assets/images/disfraces/37.jpg" },
  { ref: "DF-037", cat: "disfraces", name: "Disfraz Colegiala Azul",          desc: "Blusa de tul con mangas campana, corbata, moños y falda azul",     price: "$90.000",  img: "assets/images/disfraces/38.jpg" },
  { ref: "DF-038", cat: "disfraces", name: "Disfraz Vaquera Sheriff",         desc: "Sombrero, pañuelo, top de cuadros, falda azul y ligas rojas",      price: "$90.000",  img: "assets/images/disfraces/39.jpg" },
  { ref: "DF-039", cat: "disfraces", name: "Disfraz Detective Naranja",       desc: "Top naranja, falda de charol roja, gafas y ligas",                 price: "$90.000",  img: "assets/images/disfraces/40.jpg" },
  { ref: "DF-040", cat: "disfraces", name: "Disfraz Plomero Rojo",            desc: "Gorra, top rojo, tutú azul con tirantes y muñequeras",             price: "$90.000",  img: "assets/images/disfraces/41.jpg" },
  { ref: "DF-041", cat: "disfraces", name: "Disfraz Plomero Verde",           desc: "Gorra, top verde, tutú azul con tirantes y muñequeras",            price: "$90.000",  img: "assets/images/disfraces/42.jpg" },
  { ref: "DF-042", cat: "disfraces", name: "Disfraz Monja Negra",             desc: "Body de charol negro, velo, cuello con cruz, mangas y ligas",      price: "$90.000",  img: "assets/images/disfraces/43.jpg" },
  { ref: "DF-043", cat: "disfraces", name: "Disfraz Monja Roja",              desc: "Body de charol rojo, velo, cuello con cruz, mangas y ligas",       price: "$90.000",  img: "assets/images/disfraces/44.jpg" },
  { ref: "DF-044", cat: "disfraces", name: "Disfraz Esqueleto",               desc: "Bikini de calaveras, guantes y medias de huesos, bandana",         price: "$90.000", img: "assets/images/disfraces/45.jpg", tag: "Top" },

  /* ============ LUBRICANTES (29 productos) ============ */
  { ref: "LB-001", cat: "lubricantes", name: "Anal",                  desc: "Base acuosa · Sin fragancia ni sabor · 30 ml", price: "$45.000", img: "assets/images/lubricantes/Lubricante1.jpg" },
  { ref: "LB-002", cat: "lubricantes", name: "Anal Electrizante",     desc: "Sensación de hormigueo · Sin anestésico · 30 ml", price: "$45.000", img: "https://senintimo.co/cdn/shop/files/Lubricante_Intimo_Anal_Electrizante_30ml_Envase_y_Caja.jpg?v=1785267472&width=823", tag: "Top" },
  { ref: "LB-003", cat: "lubricantes", name: "Retardante",            desc: "Ejaculation Delay · 30 ml",           price: "$45.000", img: "https://senintimo.co/cdn/shop/files/Retardante_Ejaculation_Delay_Caja_y_Envase.jpg?v=1782855941&width=823" },
  { ref: "LB-004", cat: "lubricantes", name: "Silicona",              desc: "A prueba de agua · Larga duración · 30 ml", price: "$45.000", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgErbAr_XY8GiCNs1vhY9ZsHhZxtvbqXP311IhNDa-jMxWPEqvEDjthug&s=10" },
  { ref: "LB-005", cat: "lubricantes", name: "Chocolate",             desc: "Sensación caliente · 30 ml",          price: "$45.000", img: "https://senintimo.co/cdn/shop/files/Lubricante_intimo_Caliente_de_Chocolate_30ml.jpg?v=1789414667&width=823" },
  { ref: "LB-006", cat: "lubricantes", name: "Crema de Whisky",       desc: "Sensación caliente · 30 ml",          price: "$45.000", img: "https://senintimo.co/cdn/shop/files/Lubricante_Intimo_Crema_de_Whisky_30ml_Caja_y_frasco.jpg?v=1789414959&width=823" },
  { ref: "LB-007", cat: "lubricantes", name: "Menta",                 desc: "Sensación fría · 30 ml",              price: "$45.000", img: "https://locatelcolombia.vtexassets.com/arquivos/ids/363695/7707290871763_2_Lubricante-Sen-Intimo-Menta-Fria-X-30ml.jpg?v=638418133535630000" },
  { ref: "LB-008", cat: "lubricantes", name: "Caramelo",              desc: "Sensación caliente · 30 ml",          price: "$45.000", img: "https://senintimo.co/cdn/shop/files/Lubricante_Intimo_Caramelo_sachet_30ml.jpg?v=1789413666&width=823" },
  { ref: "LB-009", cat: "lubricantes", name: "Crema de Whisky",       desc: "Caliente y electrizante · 30 ml",     price: "$45.000", img: "https://senintimo.co/cdn/shop/files/Lubricante_Crema_de_Whisky_Electrizante.jpg?v=1785965893&width=823" },
  { ref: "LB-010", cat: "lubricantes", name: "Tequila",              desc: "Caliente y electrizante · 30 ml",     price: "$45.000", img: "https://olimpica.vtexassets.com/arquivos/ids/1264517/image-88ba9b571aa147fda519045e82f74540.jpg?v=638392838291200000" },
  { ref: "LB-011", cat: "lubricantes", name: "Mango",                desc: "Caliente y electrizante · 30 ml",     price: "$45.000", img: "https://tiendacereza.com/cdn/shop/files/0243863d8470fdbd96df36292379c4e21ecfb135_700x700.png?v=1769001136" },
  { ref: "LB-012", cat: "lubricantes", name: "Capuccino",   desc: "Sensación caliente · 30 ml",          price: "$45.000", img: "https://exitocol.vtexassets.com/arquivos/ids/33013235/image-e976db905d08454d9b907987052120ed.jpg?v=639112630275430000" },
  { ref: "LB-013", cat: "lubricantes", name: "Fruta de la Pasión",   desc: "Sensación caliente · 30 ml",          price: "$45.000", img: "https://pasteurio.vtexassets.com/arquivos/ids/213973-800-800?v=639215982224770000&width=800&height=800&aspect=true", tag: "Top" },
  { ref: "LB-014", cat: "lubricantes", name: "Cereza",               desc: "Sensación caliente · 30 ml",          price: "$45.000", img: "https://tiendacereza.com/cdn/shop/files/d0513910d71e_700x700.jpg?v=1782254647" },
  { ref: "LB-015", cat: "lubricantes", name: "Tropical",             desc: "Sensación caliente · 30 ml",          price: "$45.000", img: "https://senintimo.co/cdn/shop/files/Lubricante_caliente_tropical_envase.jpg?v=1782845061&width=1946" },
  { ref: "LB-016", cat: "lubricantes", name: "Lychee",               desc: "Caliente y electrizante · 30 ml",     price: "$45.000", img: "https://senintimo.co/cdn/shop/files/Lubricante_Lychee.jpg?v=1781209784&width=823" },
  { ref: "LB-017", cat: "lubricantes", name: "Multiorgasmos",        desc: "Sensación fría progresiva · 30 ml",   price: "$45.000", img: "https://senintimo.co/cdn/shop/files/Lubricante_Multiorgasmos_30ml.jpg?v=1782405478&width=823" },
  { ref: "LB-018", cat: "lubricantes", name: "Electrizante",         desc: "Efecto vibrador líquido · 30 ml",     price: "$45.000", img: "https://copservir.vtexassets.com/arquivos/ids/1885780-800-auto?v=639109274094730000&width=800&height=auto&aspect=true" },
  { ref: "LB-019", cat: "lubricantes", name: "Euforia",              desc: "Formulado con CBD · 30 ml",           price: "$45.000", img: "https://senintimo.co/cdn/shop/files/Multiorgasmos_Euforia_30_ml.jpg?v=1783356880&width=823" },
  { ref: "LB-020", cat: "lubricantes", name: "Frio - Calor",              desc: "Frío-Calor · Doble efecto térmico · 30 ml", price: "$45.000", img: "https://senintimo.co/cdn/shop/files/Lubricante_Intimo_Frio_Calor.jpg?v=1782411444&width=823" },
  { ref: "LB-021", cat: "lubricantes", name: "Garganta Profunda",    desc: "Anestésico suave desensibilizante · 15 ml", price: "$45.000", img: "https://senintimo.co/cdn/shop/files/Spray_Garganta_Profunda_15ml.jpg?v=1787171893&width=823" },
  { ref: "LB-022", cat: "lubricantes", name: "Estrechante",    desc: "Vibrador líquido frío · 15 ml",       price: "$45.000", img: "https://luegopagocdn.azureedge.net/content-process/products-images/prod/1428/8185dab4-a524-4fef-9f68-d83e1b6b46b4.webp" },
  { ref: "LB-023", cat: "lubricantes", name: "Neutro",          desc: "Mayor estrechez vaginal · 30 ml",     price: "$45.000", img: "https://tiendacereza.com/cdn/shop/files/9378fffae054_700x700.jpg?v=1769032381" },
  { ref: "LB-024", cat: "lubricantes", name: "Neutro Íntimo",        desc: "Con ácido hialurónico y aloe vera · 30 ml", price: "$45.000", img: "https://senintimo.co/cdn/shop/files/Lubricante_Neutro_30ml.jpg?v=1781638549&width=823" },
  { ref: "LB-025", cat: "lubricantes", name: "5 sensaciones",               desc: "Base agua · Sin aditivos · 30 ml",    price: "$45.000", img: "https://luegopagocdn.azureedge.net/content-process/products-images/prod/1307/5b0ef28b-c689-4a5c-964b-88d8ecd11b8b.webp" },
  { ref: "LB-026", cat: "lubricantes", name: "Vibrador liquido",        desc: "Gel íntimo 5 sensaciones · 30 ml",    price: "$40.000", img: "https://exitocol.vtexassets.com/arquivos/ids/29463040/image-7aaac60adabe4c9bbb1d489a604cadcb.jpg?v=638894899998830000" },

  /* ============ SENSUAL (90 productos) ============ */
  { ref: "SN-001", cat: "sensual", name: "Monokini Vaquita", desc: "Print de vaca, tiras cruzadas, diadema de cuernos y liga", price: "$65.000", img: "assets/images/sensual/2.jpg" },
  { ref: "SN-002", cat: "sensual", name: "Monokini Barras y Estrellas", desc: "Estampado de barras y estrellas con tiras cruzadas blancas", price: "$65.000", img: "assets/images/sensual/3.jpg" },
  { ref: "SN-003", cat: "sensual", name: "Conjunto Vaquita Rosa", desc: "Top y tanga print vaca con ribete rosa, cuernos y liga", price: "$65.000", img: "assets/images/sensual/4.jpg" },
  { ref: "SN-004", cat: "sensual", name: "Conjunto Barras y Estrellas", desc: "Top triángulo y tanga estampado de barras y estrellas", price: "$65.000", img: "assets/images/sensual/5.jpg", tag: "Top" },
  { ref: "SN-005", cat: "sensual", name: "Conjunto Capitana Estrella", desc: "Bandeau azul con estrella y tanga con escudo", price: "$65.000", img: "assets/images/sensual/6.jpg" },
  { ref: "SN-006", cat: "sensual", name: "Conjunto Barras y Estrellas Halter", desc: "Top halter con abertura y tanga con tiras", price: "$65.000", img: "assets/images/sensual/7.jpg" },
  { ref: "SN-007", cat: "sensual", name: "Conjunto Camuflado", desc: "Top triángulo camuflado y tanga con ligas", price: "$65.000", img: "assets/images/sensual/8.jpg" },
  { ref: "SN-008", cat: "sensual", name: "Conjunto Rayas Azul y Rojo", desc: "Bandeau de rayas con tirantes rojos y tanga azul", price: "$65.000", img: "assets/images/sensual/9.jpg" },
  { ref: "SN-009", cat: "sensual", name: "Conjunto Charol Negro", desc: "Top triángulo de charol y tanga con tiras", price: "$65.000", img: "assets/images/sensual/10.jpg" },
  { ref: "SN-010", cat: "sensual", name: "Conjunto Charol Rojo", desc: "Top halter con abertura y short de charol con aros", price: "$65.000", img: "assets/images/sensual/11.jpg" },
  { ref: "SN-011", cat: "sensual", name: "Conjunto Tul Negro Arnés", desc: "Top de tul negro, tiras cruzadas y tanga de encaje", price: "$65.000", img: "assets/images/sensual/12.jpg" },
  { ref: "SN-012", cat: "sensual", name: "Conjunto Encaje Rosa", desc: "Top de encaje rosa con tiras y tanga de doble tira", price: "$65.000", img: "assets/images/sensual/13.jpg" },
  { ref: "SN-013", cat: "sensual", name: "Conjunto Leopardo", desc: "Animal print con tiras negras y tanga a juego", price: "$65.000", img: "assets/images/sensual/14.jpg" },
  { ref: "SN-014", cat: "sensual", name: "Conjunto Labios Rojos", desc: "Top triángulo negro con labios rojos y tanga a juego", price: "$65.000", img: "assets/images/sensual/15.jpg" },
  { ref: "SN-015", cat: "sensual", name: "Conjunto Labios Negro", desc: "Top triángulo negro con labios estampados y tanga ajustable", price: "$65.000", img: "assets/images/sensual/16.jpg" },
  { ref: "SN-016", cat: "sensual", name: "Conjunto Labios Amarillos", desc: "Top triángulo negro con labios amarillos y tanga a juego", price: "$65.000", img: "assets/images/sensual/17.jpg" },
  { ref: "SN-017", cat: "sensual", name: "Conjunto Encaje Rojo con Liga", desc: "Top de encaje con tiras, tanga y liga en el muslo", price: "$65.000", img: "assets/images/sensual/18.jpg" },
  { ref: "SN-018", cat: "sensual", name: "Conjunto Encaje Verde Militar", desc: "Top con tiras, tanga de encaje y liga en el muslo", price: "$65.000", img: "assets/images/sensual/19.jpg" },
  { ref: "SN-019", cat: "sensual", name: "Conjunto Encaje Negro con Liga", desc: "Top triángulo de encaje, tanga con tiras y liga", price: "$65.000", img: "assets/images/sensual/20.jpg" },
  { ref: "SN-020", cat: "sensual", name: "Conjunto Tul Negro", desc: "Top triángulo de tul y tanga básica", price: "$65.000", img: "assets/images/sensual/21.jpg" },
  { ref: "SN-021", cat: "sensual", name: "Conjunto Encaje Rojo Clásico", desc: "Top triángulo de encaje y tanga a juego", price: "$65.000", img: "assets/images/sensual/22.jpg" },
  { ref: "SN-022", cat: "sensual", name: "Conjunto Encaje Blanco", desc: "Top triángulo de encaje y tanga con malla", price: "$65.000", img: "assets/images/sensual/23.jpg" },
  { ref: "SN-023", cat: "sensual", name: "Conjunto Mariposas Verde Neón", desc: "Top de tiras neón con apliques de mariposa y tanga", price: "$65.000", img: "assets/images/sensual/24.jpg" },
  { ref: "SN-024", cat: "sensual", name: "Conjunto Mariposas Azul", desc: "Top de tiras azules con apliques de mariposa y tanga", price: "$65.000", img: "assets/images/sensual/25.jpg" },
  { ref: "SN-025", cat: "sensual", name: "Conjunto Mariposas Rojo", desc: "Top de tiras rojas con apliques de mariposa y tanga", price: "$65.000", img: "assets/images/sensual/26.jpg" },
  { ref: "SN-026", cat: "sensual", name: "Conjunto Mariposas Amarillo", desc: "Top de tiras amarillas con apliques de mariposa y tanga", price: "$65.000", img: "assets/images/sensual/27.jpg" },
  { ref: "SN-027", cat: "sensual", name: "Conjunto Mariposas Blanco", desc: "Top de tiras blancas con apliques de mariposa y tanga", price: "$65.000", img: "assets/images/sensual/28.jpg" },
  { ref: "SN-028", cat: "sensual", name: "Conjunto Mariposas Negro", desc: "Top de tiras negras con mariposas plateadas y tanga", price: "$65.000", img: "assets/images/sensual/29.jpg" },
  { ref: "SN-029", cat: "sensual", name: "Conjunto Tul Rojo Halter", desc: "Top halter de tul con abertura y tanga de tiras", price: "$65.000", img: "assets/images/sensual/30.jpg" },
  { ref: "SN-030", cat: "sensual", name: "Conjunto Tul Café Halter", desc: "Top halter de tul con abertura y tanga de tiras", price: "$65.000", img: "assets/images/sensual/31.jpg" },
  { ref: "SN-031", cat: "sensual", name: "Conjunto Tul Blanco Halter", desc: "Top halter de tul con abertura y tanga de tiras", price: "$65.000", img: "assets/images/sensual/32.jpg", tag: "Top" },
  { ref: "SN-032", cat: "sensual", name: "Conjunto Bandeau Tul Rojo", desc: "Bandeau de tul con abertura y tanga con lazos laterales", price: "$65.000", img: "assets/images/sensual/33.jpg" },
  { ref: "SN-033", cat: "sensual", name: "Conjunto Bandeau Tul Negro", desc: "Bandeau de tul con abertura y tanga con lazos laterales", price: "$65.000", img: "assets/images/sensual/34.jpg" },
  { ref: "SN-034", cat: "sensual", name: "Conjunto Bandeau Tul Blanco", desc: "Bandeau de tul con abertura y tanga con lazos laterales", price: "$65.000", img: "assets/images/sensual/35.jpg" },
  { ref: "SN-035", cat: "sensual", name: "Conjunto Fucsia Neón", desc: "Top triángulo fucsia con ribete negro y tanga de tiras", price: "$65.000", img: "assets/images/sensual/36.jpg" },
  { ref: "SN-036", cat: "sensual", name: "Conjunto Tul Negro Tiras", desc: "Top de tul y tanga con tiras laterales", price: "$65.000", img: "assets/images/sensual/37.jpg" },
  { ref: "SN-037", cat: "sensual", name: "Conjunto Tul Rojo Tiras", desc: "Top de tul y tanga con tiras laterales", price: "$65.000", img: "assets/images/sensual/38.jpg" },
  { ref: "SN-038", cat: "sensual", name: "Conjunto Tul Blanco Tiras", desc: "Top de tul y tanga con tiras laterales", price: "$65.000", img: "assets/images/sensual/39.jpg" },
  { ref: "SN-039", cat: "sensual", name: "Body Tiras Amarillo Neón", desc: "Body de tiras neón con moños y tanga", price: "$65.000", img: "assets/images/sensual/40.jpg" },
  { ref: "SN-040", cat: "sensual", name: "Body Tiras Rojo", desc: "Body de tiras rojas con moños de satín", price: "$65.000", img: "assets/images/sensual/41.jpg" },
  { ref: "SN-041", cat: "sensual", name: "Body Tiras Negro", desc: "Body de tiras negras con moños y tanga de encaje", price: "$65.000", img: "assets/images/sensual/42.jpg" },
  { ref: "SN-042", cat: "sensual", name: "Conjunto Encaje Vino Tinto", desc: "Top de encaje con tiras y tanga de doble tira", price: "$65.000", img: "assets/images/sensual/43.jpg" },
  { ref: "SN-043", cat: "sensual", name: "Conjunto Encaje Verde Oliva", desc: "Top de encaje con tiras y tanga de doble tira", price: "$65.000", img: "assets/images/sensual/44.jpg" },
  { ref: "SN-044", cat: "sensual", name: "Conjunto Encaje Azul Rey", desc: "Top de encaje con tiras y tanga de doble tira", price: "$65.000", img: "assets/images/sensual/45.jpg" },
  { ref: "SN-045", cat: "sensual", name: "Conjunto Encaje Rojo y Negro", desc: "Top de encaje rojo con correas negras y tanga a juego", price: "$65.000", img: "assets/images/sensual/46.jpg" },
  { ref: "SN-046", cat: "sensual", name: "Conjunto Encaje Negro", desc: "Top de encaje con correas y tanga de doble tira", price: "$65.000", img: "assets/images/sensual/47.jpg" },
  { ref: "SN-047", cat: "sensual", name: "Conjunto Encaje Rosa Pastel", desc: "Top de encaje brillante con correas negras y tanga", price: "$65.000", img: "assets/images/sensual/48.jpg" },
  { ref: "SN-048", cat: "sensual", name: "Conjunto Encaje Lila", desc: "Top de encaje lila con tiras y tanga de doble tira", price: "$65.000", img: "assets/images/sensual/49.jpg" },
  { ref: "SN-049", cat: "sensual", name: "Conjunto Encaje Rojo con Tiras", desc: "Top de encaje con tira inferior y tanga de doble tira", price: "$65.000", img: "assets/images/sensual/50.jpg" },
  { ref: "SN-050", cat: "sensual", name: "Conjunto Encaje Blanco con Tiras", desc: "Top de encaje con tiras y tanga de doble tira", price: "$65.000", img: "assets/images/sensual/51.jpg" },
  { ref: "SN-051", cat: "sensual", name: "Conjunto Encaje Turquesa y Negro", desc: "Encaje turquesa con ribete negro y tanga de tiras", price: "$65.000", img: "assets/images/sensual/52.jpg" },
  { ref: "SN-052", cat: "sensual", name: "Conjunto Encaje Azul y Negro", desc: "Encaje azul con ribete negro y tanga de tiras", price: "$65.000", img: "assets/images/sensual/53.jpg" },
  { ref: "SN-053", cat: "sensual", name: "Conjunto Encaje Rojo y Negro con Tiras", desc: "Encaje bicolor con tiras rojas y tanga a juego", price: "$65.000", img: "assets/images/sensual/54.jpg" },
  { ref: "SN-054", cat: "sensual", name: "Conjunto Encaje Negro con Tiras", desc: "Top transparente de encaje, tiras y tanga de doble tira", price: "$65.000", img: "assets/images/sensual/55.jpg" },
  { ref: "SN-055", cat: "sensual", name: "Conjunto Encaje Esmeralda", desc: "Encaje verde con ribete negro y tanga de tiras", price: "$65.000", img: "assets/images/sensual/56.jpg" },
  { ref: "SN-056", cat: "sensual", name: "Conjunto Encaje Negro Clásico", desc: "Top de encaje con tirantes y tanga a juego", price: "$65.000", img: "assets/images/sensual/57.jpg" },
  { ref: "SN-057", cat: "sensual", name: "Conjunto Neón Lima", desc: "Top triángulo y tanga en color lima neón", price: "$65.000", img: "assets/images/sensual/58.jpg" },
  { ref: "SN-058", cat: "sensual", name: "Conjunto Charol Rojo Halter", desc: "Top halter de charol y tanga con tira fina", price: "$65.000", img: "assets/images/sensual/59.jpg" },
  { ref: "SN-059", cat: "sensual", name: "Conjunto Charol Negro Halter", desc: "Top halter de charol con detalle y tanga ajustable", price: "$65.000", img: "assets/images/sensual/60.jpg" },
  { ref: "SN-060", cat: "sensual", name: "Conjunto Tul Azul Rey", desc: "Top triángulo de tul y tanga de triple tira", price: "$65.000", img: "assets/images/sensual/61.jpg" },
  { ref: "SN-061", cat: "sensual", name: "Conjunto Tul Negro con Tiras", desc: "Top triángulo de tul y tanga de triple tira", price: "$65.000", img: "assets/images/sensual/62.jpg" },
  { ref: "SN-062", cat: "sensual", name: "Conjunto Tul Rojo con Tiras", desc: "Top triángulo de tul y tanga de triple tira", price: "$65.000", img: "assets/images/sensual/63.jpg" },
  { ref: "SN-063", cat: "sensual", name: "Conjunto Tul Blanco con Tiras", desc: "Top triángulo de tul con ribete y tanga de triple tira", price: "$65.000", img: "assets/images/sensual/64.jpg" },
  { ref: "SN-064", cat: "sensual", name: "Conjunto Encaje Blanco con Liga", desc: "Top de encaje con tiras, tanga y liga en el muslo", price: "$65.000", img: "assets/images/sensual/65.jpg" },
  { ref: "SN-065", cat: "sensual", name: "Conjunto Encaje Rojo con Liga Doble", desc: "Top de encaje con tiras, tanga y liga doble", price: "$65.000", img: "assets/images/sensual/66.jpg" },
  { ref: "SN-066", cat: "sensual", name: "Conjunto Encaje Negro con Liga Doble", desc: "Top de encaje con tiras, tanga y liga doble", price: "$65.000", img: "assets/images/sensual/67.jpg" },
  { ref: "SN-067", cat: "sensual", name: "Body Tul Rojo con Lazo", desc: "Body de tul con lazo frontal, escote y liga", price: "$65.000", img: "assets/images/sensual/68.jpg" },
  { ref: "SN-068", cat: "sensual", name: "Body Tul Negro Mariposas", desc: "Body de tul con apliques de mariposa y liga", price: "$65.000", img: "assets/images/sensual/69.jpg", tag: "Top" },
  { ref: "SN-069", cat: "sensual", name: "Body Tul Rojo Mariposas", desc: "Body de tul con apliques de mariposa y liga", price: "$65.000", img: "assets/images/sensual/70.jpg" },
  { ref: "SN-070", cat: "sensual", name: "Conjunto Policía Charol", desc: "Top y tanga de charol con estrellas y gorra", price: "$65.000", img: "assets/images/sensual/71.jpg" },
  { ref: "SN-071", cat: "sensual", name: "Conjunto Marinera", desc: "Top de tul con tiras, tanga azul, gorra con ancla y liga", price: "$65.000", img: "assets/images/sensual/72.jpg" },
  { ref: "SN-072", cat: "sensual", name: "Conjunto Conejita Charol", desc: "Top y tanga de charol, diadema de orejas y liga blanca", price: "$65.000", img: "assets/images/sensual/73.jpg" },
  { ref: "SN-073", cat: "sensual", name: "Conjunto Enfermera", desc: "Top y tanga con cruces, cofia y liga roja", price: "$65.000", img: "assets/images/sensual/74.jpg" },
  { ref: "SN-074", cat: "sensual", name: "Conjunto Esqueleto", desc: "Top y tanga de charol con manos de esqueleto y liga", price: "$65.000", img: "assets/images/sensual/75.jpg" },
  { ref: "SN-075", cat: "sensual", name: "Conjunto Heroína Dorada", desc: "Bandeau rojo con emblema dorado y tanga de estrellas", price: "$65.000", img: "assets/images/sensual/76.jpg" },
  { ref: "SN-076", cat: "sensual", name: "Conjunto Héroe Verde", desc: "Bandeau verde con emblema y tanga a juego", price: "$65.000", img: "assets/images/sensual/77.jpg" },
  { ref: "SN-077", cat: "sensual", name: "Conjunto Armadura Roja", desc: "Bandeau estampado de armadura y tanga a juego", price: "$65.000", img: "assets/images/sensual/78.jpg" },
  { ref: "SN-078", cat: "sensual", name: "Conjunto Murciélago", desc: "Bandeau gris con emblema amarillo y tanga negra", price: "$65.000", img: "assets/images/sensual/79.jpg" },
  { ref: "SN-079", cat: "sensual", name: "Conjunto Increíble Rojo", desc: "Bandeau rojo con emblema y tanga ajustable", price: "$65.000", img: "assets/images/sensual/80.jpg" },
  { ref: "SN-080", cat: "sensual", name: "Conjunto Araña Negro y Rojo", desc: "Bandeau estampado de araña y tanga a juego", price: "$65.000", img: "assets/images/sensual/81.jpg" },
  { ref: "SN-081", cat: "sensual", name: "Conjunto Araña Roja", desc: "Bandeau rojo con araña, tanga y antifaz", price: "$65.000", img: "assets/images/sensual/82.jpg" },
  { ref: "SN-082", cat: "sensual", name: "Conjunto Pikachu", desc: "Bandeau y tanga amarillos con estampado de Pikachu", price: "$65.000", img: "assets/images/sensual/83.jpg" },
  { ref: "SN-083", cat: "sensual", name: "Conjunto Mercenario Rojo y Negro", desc: "Bandeau rojo con detalles negros y tanga a juego", price: "$65.000", img: "assets/images/sensual/84.jpg" },
  { ref: "SN-084", cat: "sensual", name: "Conjunto Ayudante Rojo y Amarillo", desc: "Bandeau con emblema R y tanga verde a juego", price: "$65.000", img: "assets/images/sensual/85.jpg" },
  { ref: "SN-085", cat: "sensual", name: "Conjunto Martillo", desc: "Bandeau oscuro con emblema y tanga negra", price: "$65.000", img: "assets/images/sensual/86.jpg" },
  { ref: "SN-086", cat: "sensual", name: "Conjunto Mutante Amarillo", desc: "Bandeau amarillo y azul con emblema y tanga a juego", price: "$65.000", img: "assets/images/sensual/87.jpg" },
  { ref: "SN-087", cat: "sensual", name: "Conjunto Hombre de Acero", desc: "Bandeau azul con emblema rojo y tanga a juego", price: "$65.000", img: "assets/images/sensual/88.jpg" },
  { ref: "SN-088", cat: "sensual", name: "Conjunto Rayo Rojo", desc: "Bandeau con emblema de rayo y tanga a juego", price: "$65.000", img: "assets/images/sensual/89.jpg" },
  { ref: "SN-089", cat: "sensual", name: "Conjunto Detective Naranja", desc: "Bandeau naranja, tanga roja, pañuelo y gafas", price: "$65.000", img: "assets/images/sensual/90.jpg", tag: "Top" },
  { ref: "SN-090", cat: "sensual", name: "Conjunto Vaquera Sheriff", desc: "Bandeau de cuadros, tanga azul y pañuelo rojo", price: "$65.000", img: "assets/images/sensual/91.jpg", tag: "Top" },

  /* ============ BELLEZA OCULTA (83 productos) ============ */
  { ref: "BO-001", cat: "belleza", name: "Conjunto Terciopelo Azul Rey", desc: "Top triángulo, panty y arnés de piernas con cadenas", price: "$65.000", img: "assets/images/belleza/2.jpg" },
  { ref: "BO-002", cat: "belleza", name: "Conjunto Terciopelo Rojo", desc: "Top triángulo, panty y arnés de piernas con cadenas", price: "$65.000", img: "assets/images/belleza/3.jpg" },
  { ref: "BO-003", cat: "belleza", name: "Conjunto Terciopelo Vino Tinto", desc: "Top triángulo, panty y arnés de piernas con cadenas", price: "$65.000", img: "assets/images/belleza/4.jpg" },
  { ref: "BO-004", cat: "belleza", name: "Conjunto Encaje Verde Menta", desc: "Bralette de encaje, panty y arnés de piernas", price: "$65.000", img: "assets/images/belleza/5.jpg" },
  { ref: "BO-005", cat: "belleza", name: "Conjunto Encaje Azul Rey", desc: "Bralette de encaje, panty y arnés de piernas", price: "$65.000", img: "assets/images/belleza/6.jpg" },
  { ref: "BO-006", cat: "belleza", name: "Conjunto Encaje Lila", desc: "Bralette de encaje, panty y arnés de piernas", price: "$65.000", img: "assets/images/belleza/7.jpg" },
  { ref: "BO-007", cat: "belleza", name: "Conjunto Encaje Rojo", desc: "Bralette de encaje, panty y arnés de piernas", price: "$65.000", img: "assets/images/belleza/8.jpg" },
  { ref: "BO-008", cat: "belleza", name: "Conjunto Holográfico Rosa", desc: "Top transparente iridiscente con arnés y liga en el muslo", price: "$65.000", img: "assets/images/belleza/9.jpg" },
  { ref: "BO-009", cat: "belleza", name: "Conjunto Charol Rosa", desc: "Top triángulo de charol, panty y arnés con cadenas", price: "$65.000", img: "assets/images/belleza/10.jpg" },
  { ref: "BO-010", cat: "belleza", name: "Conjunto Charol Rojo", desc: "Top triángulo de charol, panty y arnés con cadenas", price: "$65.000", img: "assets/images/belleza/11.jpg" },
  { ref: "BO-011", cat: "belleza", name: "Conjunto Charol Negro", desc: "Top triángulo de charol, panty y arnés con cadenas", price: "$65.000", img: "assets/images/belleza/12.jpg" },
  { ref: "BO-012", cat: "belleza", name: "Body Charol Rosa", desc: "Body de charol con tiras y arnés de piernas", price: "$65.000", img: "assets/images/belleza/13.jpg" },
  { ref: "BO-013", cat: "belleza", name: "Body Charol Rojo", desc: "Body de charol con tiras y arnés de piernas", price: "$65.000", img: "assets/images/belleza/14.jpg" },
  { ref: "BO-014", cat: "belleza", name: "Body Charol Negro", desc: "Body de charol con tiras y arnés de piernas", price: "$65.000", img: "assets/images/belleza/15.jpg" },
  { ref: "BO-015", cat: "belleza", name: "Babydoll Rojo Abierto", desc: "Babydoll de tul con encaje, panty y tiras", price: "$65.000", img: "assets/images/belleza/16.jpg" },
  { ref: "BO-016", cat: "belleza", name: "Babydoll Negro Abierto", desc: "Babydoll de tul con encaje, panty y tiras", price: "$65.000", img: "assets/images/belleza/17.jpg" },
  { ref: "BO-017", cat: "belleza", name: "Babydoll Blanco Abierto", desc: "Babydoll de tul con encaje, panty y tiras", price: "$65.000", img: "assets/images/belleza/18.jpg" },
  { ref: "BO-018", cat: "belleza", name: "Body Encaje y Tul Negro", desc: "Body de encaje con tul, gargantilla y arnés de piernas", price: "$65.000", img: "assets/images/belleza/19.jpg" },
  { ref: "BO-019", cat: "belleza", name: "Conjunto Encaje Nude y Negro", desc: "Top de encaje claro con tiras negras y arnés de piernas", price: "$65.000", img: "assets/images/belleza/20.jpg" },
  { ref: "BO-020", cat: "belleza", name: "Babydoll Tul Negro", desc: "Babydoll de tul con encaje, panty y liga", price: "$65.000", img: "assets/images/belleza/21.jpg" },
  { ref: "BO-021", cat: "belleza", name: "Conjunto Bordado Amarillo", desc: "Tul bordado con arnés amarillo y liga", price: "$65.000", img: "assets/images/belleza/22.jpg" },
  { ref: "BO-022", cat: "belleza", name: "Conjunto Bordado Rojo", desc: "Tul bordado con arnés rojo y liga", price: "$65.000", img: "assets/images/belleza/23.jpg" },
  { ref: "BO-023", cat: "belleza", name: "Conjunto Bordado Negro y Rojo", desc: "Tul bordado floral con arnés negro y liga", price: "$65.000", img: "assets/images/belleza/24.jpg" },
  { ref: "BO-024", cat: "belleza", name: "Conjunto Bordado Azul y Dorado", desc: "Tul bordado con arnés azul y liga", price: "$65.000", img: "assets/images/belleza/25.jpg" },
  { ref: "BO-025", cat: "belleza", name: "Conjunto Bordado Rojo y Dorado", desc: "Tul bordado con arnés rojo y liga", price: "$65.000", img: "assets/images/belleza/26.jpg" },
  { ref: "BO-026", cat: "belleza", name: "Conjunto Bordado Verde Menta", desc: "Tul bordado con arnés menta y liga", price: "$65.000", img: "assets/images/belleza/27.jpg" },
  { ref: "BO-027", cat: "belleza", name: "Conjunto Encaje Azul con Portaligas", desc: "Bralette, panty, portaligas y medias de encaje", price: "$65.000", img: "assets/images/belleza/28.jpg" },
  { ref: "BO-028", cat: "belleza", name: "Conjunto Encaje Rosa", desc: "Bralette de encaje, panty y arnés de piernas", price: "$65.000", img: "assets/images/belleza/29.jpg" },
  { ref: "BO-029", cat: "belleza", name: "Conjunto Encaje Celeste y Rosa", desc: "Encaje celeste con tiras rosa y arnés de piernas", price: "$65.000", img: "assets/images/belleza/30.jpg" },
  { ref: "BO-030", cat: "belleza", name: "Conjunto Encaje Rojo con Tiras", desc: "Top de encaje, panty y arnés con tiras", price: "$65.000", img: "assets/images/belleza/31.jpg" },
  { ref: "BO-031", cat: "belleza", name: "Conjunto Encaje Menta con Tiras", desc: "Top de encaje, panty y arnés con tiras", price: "$65.000", img: "assets/images/belleza/32.jpg" },
  { ref: "BO-032", cat: "belleza", name: "Conjunto Encaje Negro con Arnés", desc: "Top de encaje, panty y arnés de piernas", price: "$65.000", img: "assets/images/belleza/33.jpg" },
  { ref: "BO-033", cat: "belleza", name: "Conjunto Encaje Azul con Tiras", desc: "Top con tiras, panty de encaje y portaligas", price: "$65.000", img: "assets/images/belleza/34.jpg" },
  { ref: "BO-034", cat: "belleza", name: "Conjunto Encaje Negro con Portaligas", desc: "Top con tiras, panty de encaje y portaligas", price: "$65.000", img: "assets/images/belleza/35.jpg" },
  { ref: "BO-035", cat: "belleza", name: "Conjunto Encaje Negro Hombros Caídos", desc: "Top de hombros caídos, tanga de encaje y liga", price: "$65.000", img: "assets/images/belleza/36.jpg" },
  { ref: "BO-036", cat: "belleza", name: "Conjunto Encaje Rosa con Portaligas", desc: "Top con tiras, panty de encaje y portaligas", price: "$65.000", img: "assets/images/belleza/37.jpg" },
  { ref: "BO-037", cat: "belleza", name: "Conjunto Encaje Blanco Hombros Caídos", desc: "Top de hombros caídos, tanga de encaje y liga", price: "$65.000", img: "assets/images/belleza/38.jpg" },
  { ref: "BO-038", cat: "belleza", name: "Conjunto Encaje Amarillo Hombros Caídos", desc: "Top con mariposas, tanga de encaje y liga", price: "$65.000", img: "assets/images/belleza/39.jpg" },
  { ref: "BO-039", cat: "belleza", name: "Conjunto Encaje Lila con Portaligas", desc: "Top con tiras, panty de encaje y portaligas", price: "$65.000", img: "assets/images/belleza/40.jpg" },
  { ref: "BO-040", cat: "belleza", name: "Conjunto Encaje Rojo Hombros Caídos", desc: "Top de hombros caídos, tanga de encaje y liga", price: "$65.000", img: "assets/images/belleza/41.jpg" },
  { ref: "BO-041", cat: "belleza", name: "Conjunto Encaje Azul Hombros Caídos", desc: "Top con mariposas, tanga de encaje y liga", price: "$65.000", img: "assets/images/belleza/42.jpg" },
  { ref: "BO-042", cat: "belleza", name: "Conjunto Encaje Rojo con Portaligas", desc: "Top con tiras, panty de encaje y portaligas", price: "$65.000", img: "assets/images/belleza/43.jpg" },
  { ref: "BO-043", cat: "belleza", name: "Babydoll Tul Negro con Volantes", desc: "Babydoll de tul con volantes, encaje y panty", price: "$65.000", img: "assets/images/belleza/44.jpg" },
  { ref: "BO-044", cat: "belleza", name: "Babydoll Rojo con Volantes", desc: "Babydoll de tul con volantes, panty y liga", price: "$65.000", img: "assets/images/belleza/45.jpg" },
  { ref: "BO-045", cat: "belleza", name: "Vestido Negro con Encaje", desc: "Minivestido satinado con escote de encaje y abertura lateral", price: "$65.000", img: "assets/images/belleza/46.jpg" },
  { ref: "BO-046", cat: "belleza", name: "Conjunto Encaje Azul Cruzado", desc: "Top cruzado, panty de encaje y portaligas", price: "$65.000", img: "assets/images/belleza/47.jpg" },
  { ref: "BO-047", cat: "belleza", name: "Conjunto Encaje Rojo Cruzado", desc: "Top cruzado, panty de encaje y portaligas", price: "$65.000", img: "assets/images/belleza/48.jpg" },
  { ref: "BO-048", cat: "belleza", name: "Babydoll Tul Negro con Moño", desc: "Babydoll de tul con encaje, moño y panty", price: "$65.000", img: "assets/images/belleza/49.jpg" },
  { ref: "BO-049", cat: "belleza", name: "Body Encaje Rojo Bordado", desc: "Body de encaje con escote profundo y liga", price: "$65.000", img: "assets/images/belleza/50.jpg" },
  { ref: "BO-050", cat: "belleza", name: "Body Encaje Azul Rey", desc: "Body de encaje con escote profundo y liga", price: "$65.000", img: "assets/images/belleza/51.jpg" },
  { ref: "BO-051", cat: "belleza", name: "Babydoll Tul Negro y Rosa", desc: "Babydoll de tul con encaje rosa, panty y liga", price: "$65.000", img: "assets/images/belleza/52.jpg", tag: "Top" },
  { ref: "BO-052", cat: "belleza", name: "Conjunto Encaje Negro Cruzado", desc: "Top cruzado, panty de encaje y portaligas", price: "$65.000", img: "assets/images/belleza/53.jpg" },
  { ref: "BO-053", cat: "belleza", name: "Babydoll Leopardo", desc: "Babydoll animal print con encaje negro", price: "$65.000", img: "assets/images/belleza/54.jpg" },
  { ref: "BO-054", cat: "belleza", name: "Body Encaje Negro", desc: "Body de encaje con escote profundo y liga", price: "$65.000", img: "assets/images/belleza/55.jpg" },
  { ref: "BO-055", cat: "belleza", name: "Babydoll Azul Rey Espalda Abierta", desc: "Babydoll de tul con encaje y espalda abierta", price: "$65.000", img: "assets/images/belleza/56.jpg" },
  { ref: "BO-056", cat: "belleza", name: "Conjunto Encaje Negro con Falda", desc: "Top con tiras, panty de falda con volantes y ligas", price: "$65.000", img: "assets/images/belleza/57.jpg" },
  { ref: "BO-057", cat: "belleza", name: "Babydoll Rojo con Short", desc: "Babydoll de tul con volantes y short a juego", price: "$65.000", img: "assets/images/belleza/58.jpg" },
  { ref: "BO-058", cat: "belleza", name: "Babydoll Rosa Abierto", desc: "Babydoll de tul con encaje, panty y liga", price: "$65.000", img: "assets/images/belleza/59.jpg" },
  { ref: "BO-059", cat: "belleza", name: "Babydoll Blanco con Liga", desc: "Babydoll de tul con encaje, panty y liga", price: "$65.000", img: "assets/images/belleza/60.jpg" },
  { ref: "BO-060", cat: "belleza", name: "Babydoll Negro con Liga", desc: "Babydoll de tul con encaje, panty y liga", price: "$65.000", img: "assets/images/belleza/61.jpg" },
  { ref: "BO-061", cat: "belleza", name: "Babydoll Blanco con Arnés", desc: "Babydoll de tul con encaje, panty y arnés de piernas", price: "$65.000", img: "assets/images/belleza/62.jpg" },
  { ref: "BO-062", cat: "belleza", name: "Babydoll Rojo con Portaligas", desc: "Babydoll de tul con encaje, panty y portaligas", price: "$65.000", img: "assets/images/belleza/63.jpg" },
  { ref: "BO-063", cat: "belleza", name: "Body Rojo Encaje y Tul", desc: "Body de encaje con tul, gargantilla y arnés de piernas", price: "$65.000", img: "assets/images/belleza/64.jpg" },
  { ref: "BO-064", cat: "belleza", name: "Conjunto Encaje Negro con Portaligas Clásico", desc: "Bralette, panty de encaje y portaligas", price: "$65.000", img: "assets/images/belleza/65.jpg" },
  { ref: "BO-065", cat: "belleza", name: "Conjunto Encaje Blanco con Tiras", desc: "Top con tiras, panty de encaje y liga", price: "$65.000", img: "assets/images/belleza/66.jpg" },
  { ref: "BO-066", cat: "belleza", name: "Conjunto Encaje Negro con Tiras", desc: "Top con tiras, panty de doble tira y liga", price: "$65.000", img: "assets/images/belleza/67.jpg" },
  { ref: "BO-067", cat: "belleza", name: "Body Tul Rojo", desc: "Body de tul con espalda abierta y arnés de piernas", price: "$65.000", img: "assets/images/belleza/68.jpg" },
  { ref: "BO-068", cat: "belleza", name: "Body Fucsia Neón", desc: "Body ajustado con arnés de piernas rosa", price: "$65.000", img: "assets/images/belleza/69.jpg" },
  { ref: "BO-069", cat: "belleza", name: "Body Verde Neón", desc: "Body ajustado con arnés de piernas neón", price: "$65.000", img: "assets/images/belleza/70.jpg" },
  { ref: "BO-070", cat: "belleza", name: "Body Tul Negro", desc: "Body de tul con arnés de piernas", price: "$65.000", img: "assets/images/belleza/71.jpg" },
  { ref: "BO-071", cat: "belleza", name: "Body Blanco", desc: "Body de tul con arnés de piernas", price: "$65.000", img: "assets/images/belleza/72.jpg" },
  { ref: "BO-072", cat: "belleza", name: "Vestido Tul Negro", desc: "Minivestido de tul con encaje y espalda abierta", price: "$65.000", img: "assets/images/belleza/73.jpg" },
  { ref: "BO-073", cat: "belleza", name: "Vestido Tul Rosa", desc: "Minivestido de tul con encaje y espalda abierta", price: "$65.000", img: "assets/images/belleza/74.jpg" },
  { ref: "BO-074", cat: "belleza", name: "Vestido Tul Vino Tinto", desc: "Minivestido de tul con encaje y espalda abierta", price: "$65.000", img: "assets/images/belleza/75.jpg" },
  { ref: "BO-075", cat: "belleza", name: "Babydoll Azul Rey con Volantes", desc: "Babydoll de tul con encaje, volantes y short", price: "$65.000", img: "assets/images/belleza/76.jpg" },
  { ref: "BO-076", cat: "belleza", name: "Vestido Encaje Blanco", desc: "Minivestido de encaje y tul con escote en V", price: "$65.000", img: "assets/images/belleza/77.jpg" },
  { ref: "BO-077", cat: "belleza", name: "Vestido Encaje Rojo", desc: "Minivestido de encaje y tul con escote en V", price: "$65.000", img: "assets/images/belleza/78.jpg" },
  { ref: "BO-078", cat: "belleza", name: "Vestido Encaje Negro", desc: "Minivestido de encaje y tul con escote en V", price: "$65.000", img: "assets/images/belleza/79.jpg" },
  { ref: "BO-079", cat: "belleza", name: "Vestido Encaje Azul Rey", desc: "Minivestido de encaje y tul con escote en V", price: "$65.000", img: "assets/images/belleza/80.jpg" },
  { ref: "BO-080", cat: "belleza", name: "Babydoll Encaje Negro", desc: "Babydoll de encaje con tul y escote en V", price: "$65.000", img: "assets/images/belleza/81.jpg" },
  { ref: "BO-081", cat: "belleza", name: "Babydoll Leopardo y Encaje", desc: "Babydoll de encaje negro con abertura en leopardo", price: "$65.000", img: "assets/images/belleza/82.jpg" },
  { ref: "BO-082", cat: "belleza", name: "Conjunto Barras y Estrellas con Arnés", desc: "Top estampado, panty rojo, ligas y manga a juego", price: "$65.000", img: "assets/images/belleza/83.jpg", tag: "Top" },
  { ref: "BO-083", cat: "belleza", name: "Body Azul Rey con Arnés", desc: "Body de encaje y tul con gargantilla y arnés de piernas", price: "$65.000", img: "assets/images/belleza/84.jpg", tag: "Top" },
];

const ADMIN_SESSION_KEY = 'erotic_admin_unlocked_v1';
const SEASON_CAT_SLUG = 'temporada';

let outOfStockSet = new Set();
let archivedSet = new Set();
let seasonState = {
  categoryLabel: '',
  items: [],
};

let currentFilter = 'all';
let currentQuery = '';
let catalogCards = [];
let selectedSeasonFile = null;
let selectedSeasonDataUrl = '';
let previewRequestId = 0;

function resetBodyScrollLock() {
  document.body.style.overflow = '';
}

function isProductOutOfStock(ref) {
  return outOfStockSet.has(String(ref || '').trim());
}

function isProductArchived(ref) {
  return archivedSet.has(String(ref || '').trim());
}

function parsePriceCOP(priceStr) {
  const digits = String(priceStr || '').replace(/[^\d]/g, '');
  return Number(digits) || 0;
}

function formatCOP(amount) {
  return '$' + Number(amount || 0).toLocaleString('es-CO');
}

function resolveProductImage(product) {
  if (product.img && product.img.trim() !== '') {
    const rawImg = product.img.trim();
    if (rawImg.startsWith('data:') || rawImg.startsWith('blob:') || /^https?:\/\//i.test(rawImg)) {
      return rawImg;
    }
    return rawImg.replace(/^\/+/, '');
  }
  const bg = {
    lenceria:    '5c0632',
    disfraces:   '0b3c42',
    lubricantes: '121212',
    sensual:     '7a0d42',
    belleza:     '5c0632',
    temporada:   '5c0632',
  }[product.cat] || '5c0632';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800"><rect width="600" height="800" fill="#${bg}"/><rect x="36" y="36" width="528" height="728" fill="none" stroke="#d4af37" stroke-opacity="0.45" stroke-width="2"/><text x="300" y="385" fill="#ede6da" font-family="Georgia, serif" font-size="34" text-anchor="middle">EROTIC LENCERÍA</text><text x="300" y="435" fill="#d4af37" font-family="sans-serif" font-size="22" letter-spacing="4" text-anchor="middle">${product.ref}</text></svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('No se pudo leer el archivo'));
    reader.readAsDataURL(file);
  });
}

async function compressImageFile(file, maxWidth = 900, quality = 0.82) {
  const originalDataUrl = await readFileAsDataUrl(file);
  if (file.type === 'image/gif') {
    return originalDataUrl;
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(originalDataUrl);
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
      const compressed =
        outputType === 'image/png'
          ? canvas.toDataURL('image/png')
          : canvas.toDataURL('image/jpeg', quality);

      resolve(compressed.length < originalDataUrl.length ? compressed : originalDataUrl);
    };
    img.onerror = () => resolve(originalDataUrl);
    img.src = originalDataUrl;
  });
}

function hasActiveSeasonCategory() {
  return Boolean(seasonState.categoryLabel && seasonState.categoryLabel.trim() !== '');
}

function getAllCatalogProducts() {
  const baseList = !hasActiveSeasonCategory()
    ? [...PRODUCTS]
    : [
        ...PRODUCTS,
        ...(seasonState.items || []).map((item) => ({
          ref: String(item.ref || '').trim(),
          cat: SEASON_CAT_SLUG,
          name: String(item.name || '').trim(),
          desc: String(item.desc || '').trim(),
          price: String(item.price || '$65.000').trim(),
          img: String(item.img || '').trim(),
          tag: item.tag ? String(item.tag).trim() : '',
          isSeason: true,
        })),
      ];

  return baseList.filter((p) => !isProductArchived(p.ref));
}

function getArchivedCatalogProducts() {
  const fullList = !hasActiveSeasonCategory()
    ? [...PRODUCTS]
    : [
        ...PRODUCTS,
        ...(seasonState.items || []).map((item) => ({
          ref: String(item.ref || '').trim(),
          cat: SEASON_CAT_SLUG,
          name: String(item.name || '').trim(),
          desc: String(item.desc || '').trim(),
          price: String(item.price || '$65.000').trim(),
          img: String(item.img || '').trim(),
          tag: item.tag ? String(item.tag).trim() : '',
          isSeason: true,
        })),
      ];

  return fullList.filter((p) => isProductArchived(p.ref));
}

function normalizeText(str) {
  return (str || '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function applyCatalogFilters() {
  const countEl = document.getElementById('catalogCount');
  const emptyEl = document.getElementById('catalogEmpty');
  const q = normalizeText(currentQuery);
  let visible = 0;

  catalogCards.forEach((card) => {
    const cat = card.dataset.category || '';
    const name = normalizeText(card.dataset.name);
    const ref = normalizeText(card.dataset.ref);
    const desc = normalizeText(card.querySelector('.card__desc')?.textContent);

    const matchesFilter = currentFilter === 'all' || cat === currentFilter;
    const matchesQuery =
      q === '' ||
      name.includes(q) ||
      ref.includes(q) ||
      desc.includes(q);

    const show = matchesFilter && matchesQuery;
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });

  if (countEl) {
    const label = visible === 1 ? 'producto' : 'productos';
    countEl.textContent = `${visible} ${label}`;
  }
  if (emptyEl) {
    emptyEl.hidden = visible !== 0;
  }
}

function syncSeasonFilterAndPlusBtn() {
  const filtersContainer = document.querySelector('.catalog-filters');
  if (!filtersContainer) return;

  const activeSeason = hasActiveSeasonCategory();
  let chip = filtersContainer.querySelector(`[data-filter="${SEASON_CAT_SLUG}"]`);

  if (!activeSeason) {
    if (chip) chip.remove();
    if (currentFilter === SEASON_CAT_SLUG) {
      currentFilter = 'all';
    }
  } else {
    if (!chip) {
      chip = document.createElement('button');
      chip.className = 'filter-chip';
      chip.dataset.filter = SEASON_CAT_SLUG;
      chip.type = 'button';
      chip.setAttribute('role', 'tab');
      filtersContainer.appendChild(chip);
    }
    chip.textContent = seasonState.categoryLabel.trim();
  }

  let addBtn = filtersContainer.querySelector('#seasonPlusBtn');
  if (!addBtn) {
    addBtn = document.createElement('button');
    addBtn.id = 'seasonPlusBtn';
    addBtn.className = 'catalog-filters__add-btn';
    addBtn.type = 'button';
    addBtn.title = 'Gestionar categoría y tarjetas de temporada';
    addBtn.innerHTML = `<span aria-hidden="true">+</span> <span>Temporada</span>`;
    addBtn.addEventListener('click', () => {
      if (typeof window.openSeasonModal === 'function') {
        window.openSeasonModal();
      }
    });
    filtersContainer.appendChild(addBtn);
  }
}

function bindFilterChips() {
  const chips = Array.from(document.querySelectorAll('.filter-chip'));
  chips.forEach((chip) => {
    chip.classList.toggle('is-active', chip.dataset.filter === currentFilter);
    if (chip.dataset.bound === '1') return;
    chip.dataset.bound = '1';

    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      currentFilter = chip.dataset.filter || 'all';
      applyCatalogFilters();
      const newUrl = currentFilter === 'all'
        ? 'catalogo.html'
        : `catalogo.html?cat=${currentFilter}`;
      window.history.replaceState({}, '', newUrl);
    });
  });
}

function renderArchivedProductsSection() {
  const sectionEl = document.getElementById('adminArchivedSection');
  const gridEl = document.getElementById('adminArchivedGrid');
  const countEl = document.getElementById('adminArchivedCount');
  const emptyEl = document.getElementById('adminArchivedEmpty');
  if (!sectionEl || !gridEl) return;

  const archivedList = getArchivedCatalogProducts();

  if (countEl) {
    countEl.textContent = `${archivedList.length} ${archivedList.length === 1 ? 'oculto' : 'ocultos'}`;
  }

  if (archivedList.length === 0) {
    gridEl.innerHTML = '';
    if (emptyEl) emptyEl.hidden = false;
    return;
  }

  if (emptyEl) emptyEl.hidden = true;

  const fragment = document.createDocumentFragment();
  archivedList.forEach((p) => {
    const cleanRef = String(p.ref || '').trim();
    const card = document.createElement('article');
    card.className = 'card is-archived-card';
    card.dataset.archivedRef = cleanRef;

    const imgSrc = resolveProductImage(p);
    const formattedPrice = formatCOP(parsePriceCOP(p.price));
    const soldOut = isProductOutOfStock(cleanRef);

    card.innerHTML = `
      <div class="card__media">
        <img class="card__img" src="${imgSrc}" alt="${p.name}" loading="lazy">
        <span class="card__archived-badge">Oculto del catálogo</span>
        <span class="card__ref">REF: ${cleanRef}</span>
      </div>
      <div class="card__body">
        <h3 class="card__name">${p.name}</h3>
        <p class="card__desc">${p.desc}</p>
        <p class="card__price">${formattedPrice}</p>
        <small class="card__archived-meta">
          Estado previo: ${soldOut ? 'Agotado' : 'Disponible'} · Foto conservada
        </small>
        <button
          class="card__admin-restore"
          type="button"
          data-restore-product="${cleanRef}"
        >
          Restaurar al catálogo
        </button>
      </div>
    `;
    fragment.appendChild(card);
  });

  gridEl.innerHTML = '';
  gridEl.appendChild(fragment);
}

function renderCatalogCards() {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;

  const allProducts = getAllCatalogProducts();
  const fragment = document.createDocumentFragment();

  allProducts.forEach((p) => {
    const cleanRef = String(p.ref || '').trim();
    const card = document.createElement('article');
    card.className = 'card';
    card.dataset.category = p.cat;
    card.dataset.name = p.name;
    card.dataset.ref = cleanRef;

    const imgSrc = resolveProductImage(p);
    const tagHTML = p.tag ? `<span class="card__tag">${p.tag}</span>` : '';
    const formattedPrice = formatCOP(parsePriceCOP(p.price));
    const outOfStock = isProductOutOfStock(cleanRef);
    if (outOfStock) card.classList.add('is-sold-out');

    const deleteSeasonBtn = p.isSeason
      ? `<button class="card__admin-delete" type="button" data-delete-season="${cleanRef}">Borrar de temporada</button>`
      : '';

    card.innerHTML = `
      <div class="card__media">
        <img class="card__img" src="${imgSrc}" alt="${p.name}" loading="lazy">
        ${tagHTML}
        <span class="card__soldout-badge" ${outOfStock ? '' : 'hidden'}>Agotado</span>
        <span class="card__ref">REF: ${cleanRef}</span>
      </div>
      <div class="card__body">
        <h3 class="card__name">${p.name}</h3>
        <p class="card__desc">${p.desc}</p>
        <p class="card__price">${formattedPrice}</p>
        <div class="card__actions">
          <button
            class="card__btn card__btn--add"
            type="button"
            data-add-cart="${cleanRef}"
            ${outOfStock ? 'disabled' : ''}
          >
            ${outOfStock ? 'Agotado' : 'Agregar al carrito'}
          </button>
        </div>

        <button class="card__admin-toggle" type="button" data-toggle-stock="${cleanRef}">
          ${outOfStock ? 'Marcar disponible' : 'Marcar agotado'}
        </button>
        <button class="card__admin-hide" type="button" data-archive-product="${cleanRef}">
          Quitar del catálogo
        </button>
        ${deleteSeasonBtn}
      </div>
    `;

    fragment.appendChild(card);
  });

  grid.innerHTML = '';
  grid.appendChild(fragment);
  catalogCards = Array.from(grid.querySelectorAll('.card'));
  syncSeasonFilterAndPlusBtn();
  bindFilterChips();
  applyCatalogFilters();
  syncCardsOutOfStockUI();
  renderArchivedProductsSection();
}

function initCatalog() {
  const grid = document.getElementById('catalogGrid');
  const search = document.getElementById('catalogSearch');
  const clearBtn = document.getElementById('catalogClear');

  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  const catFromURL = (params.get('cat') || '').toLowerCase();
  const validCategories = ['lenceria', 'disfraces', 'lubricantes', 'sensual', 'belleza', SEASON_CAT_SLUG];

  if (validCategories.includes(catFromURL)) {
    currentFilter = catFromURL;
  }

  renderCatalogCards();

  if (search) {
    search.addEventListener('input', (e) => {
      currentQuery = e.target.value;
      if (search.parentElement) {
        search.parentElement.classList.toggle('has-value', currentQuery.length > 0);
      }
      applyCatalogFilters();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      currentQuery = '';
      if (search) {
        search.value = '';
        search.parentElement?.classList.remove('has-value');
        search.focus();
      }
      applyCatalogFilters();
    });
  }
}

function syncCardsOutOfStockUI() {
  document.querySelectorAll('#catalogGrid .card[data-ref]').forEach((card) => {
    const ref = String(card.dataset.ref || '').trim();
    const out = isProductOutOfStock(ref);
    card.classList.toggle('is-sold-out', out);

    const badge = card.querySelector('.card__soldout-badge');
    if (badge) badge.hidden = !out;

    const addBtn = card.querySelector('[data-add-cart]');
    if (addBtn) {
      addBtn.disabled = out;
      if (!addBtn.classList.contains('is-added')) {
        addBtn.textContent = out ? 'Agotado' : 'Agregar al carrito';
      }
    }

    const adminBtn = card.querySelector('[data-toggle-stock]');
    if (adminBtn && !adminBtn.disabled) {
      adminBtn.textContent = out ? 'Marcar disponible' : 'Marcar agotado';
    }
  });
}

function showAdminToast(message, isError = false) {
  const toast = document.getElementById('adminToast');
  if (!toast) {
    alert(message);
    return;
  }
  toast.textContent = message;
  toast.classList.toggle('is-error', isError);
  toast.hidden = false;

  clearTimeout(window.__adminToastTimer);
  window.__adminToastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

function initStockAndAdmin() {
  const grid = document.getElementById('catalogGrid');
  const archivedGrid = document.getElementById('adminArchivedGrid');
  const trigger = document.getElementById('adminTrigger');
  const modal = document.getElementById('adminModal');
  const backdrop = document.getElementById('adminModalBackdrop');
  const closeBtn = document.getElementById('adminModalClose');
  const form = document.getElementById('adminLoginForm');
  const passInput = document.getElementById('adminPassInput');
  const passError = document.getElementById('adminPassError');
  const logoutBtn = document.getElementById('adminLogoutBtn');

  const seasonModal = document.getElementById('seasonModal');
  const seasonBackdrop = document.getElementById('seasonModalBackdrop');
  const seasonCloseBtn = document.getElementById('seasonModalClose');
  const cancelSeasonModalBtn = document.getElementById('cancelSeasonModalBtn');
  const seasonCatForm = document.getElementById('seasonCategoryForm');
  const seasonCatInput = document.getElementById('seasonCatName');
  const deleteSeasonCatBtn = document.getElementById('deleteSeasonCatBtn');
  const seasonProdForm = document.getElementById('seasonProductForm');

  const spImgInput = document.getElementById('spImg');
  const spImgFileInput = document.getElementById('spImgFile');
  const spImgClearBtn = document.getElementById('spImgClearBtn');
  const spImgFileName = document.getElementById('spImgFileName');
  const spImgPreviewBox = document.getElementById('spImgPreviewBox');
  const spImgPreview = document.getElementById('spImgPreview');
  const spImgPreviewLabel = document.getElementById('spImgPreviewLabel');
  const spSubmitBtn = document.getElementById('spSubmitBtn');

  resetBodyScrollLock();

  if (
    sessionStorage.getItem(ADMIN_SESSION_KEY) === '1' &&
    typeof window.hasAdminToken === 'function' &&
    window.hasAdminToken()
  ) {
    document.body.classList.add('is-admin-mode');
    if (logoutBtn) logoutBtn.hidden = false;
  } else {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
  }

  syncSeasonFilterAndPlusBtn();
  renderArchivedProductsSection();

  function hideSeasonPreview() {
    previewRequestId += 1;
    if (spImgPreview) {
      spImgPreview.onload = null;
      spImgPreview.onerror = null;
      spImgPreview.removeAttribute('src');
      spImgPreview.hidden = true;
    }
    if (spImgPreviewLabel) {
      spImgPreviewLabel.textContent = '';
    }
    if (spImgPreviewBox) {
      spImgPreviewBox.hidden = true;
    }
  }

  function refreshSeasonImagePreview() {
    if (!spImgPreviewBox || !spImgPreview) return;

    const urlVal = (spImgInput?.value || '').trim();
    const targetSrc = selectedSeasonDataUrl
      ? selectedSeasonDataUrl
      : urlVal
        ? resolveProductImage({ cat: SEASON_CAT_SLUG, ref: 'TEMP', img: urlVal })
        : '';

    if (!targetSrc) {
      hideSeasonPreview();
      return;
    }

    const requestId = ++previewRequestId;
    const labelText = selectedSeasonDataUrl
      ? (selectedSeasonFile ? `Archivo: ${selectedSeasonFile.name}` : 'Imagen cargada')
      : `Vista previa: ${urlVal}`;

    spImgPreview.hidden = true;
    spImgPreviewBox.hidden = false;
    if (spImgPreviewLabel) {
      spImgPreviewLabel.textContent = 'Cargando vista previa...';
    }

    const probe = new Image();
    probe.onload = () => {
      if (requestId !== previewRequestId) return;
      spImgPreview.src = targetSrc;
      spImgPreview.hidden = false;
      if (spImgPreviewLabel) {
        spImgPreviewLabel.textContent = labelText;
      }
    };
    probe.onerror = () => {
      if (requestId !== previewRequestId) return;
      spImgPreview.removeAttribute('src');
      spImgPreview.hidden = true;
      if (spImgPreviewLabel) {
        spImgPreviewLabel.textContent = 'No se pudo cargar la imagen (revisa la URL o ruta)';
      }
    };
    probe.src = targetSrc;
  }

  function clearUploadedSeasonFile() {
    selectedSeasonFile = null;
    selectedSeasonDataUrl = '';
    if (spImgFileInput) spImgFileInput.value = '';
    if (spImgClearBtn) spImgClearBtn.hidden = true;
    if (spImgFileName) {
      spImgFileName.textContent =
        'Formatos JPG, PNG, WEBP o GIF (se optimiza automáticamente si pesa mucho).';
    }
    refreshSeasonImagePreview();
  }

  spImgInput?.addEventListener('input', refreshSeasonImagePreview);

  spImgFileInput?.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) {
      clearUploadedSeasonFile();
      return;
    }

    if (!file.type.startsWith('image/')) {
      showAdminToast('Selecciona un archivo de imagen válido', true);
      clearUploadedSeasonFile();
      return;
    }

    try {
      const dataUrl = await compressImageFile(file);
      selectedSeasonFile = file;
      selectedSeasonDataUrl = dataUrl;
      if (spImgClearBtn) spImgClearBtn.hidden = false;
      if (spImgFileName) {
        spImgFileName.textContent = `Seleccionado: ${file.name}`;
      }
      refreshSeasonImagePreview();
    } catch {
      showAdminToast('No se pudo cargar la imagen seleccionada', true);
      clearUploadedSeasonFile();
    }
  });

  spImgClearBtn?.addEventListener('click', clearUploadedSeasonFile);

  function openSeasonModal() {
    if (!document.body.classList.contains('is-admin-mode')) return;
    if (!seasonModal || !seasonBackdrop) return;
    closeAdminModal();
    if (seasonCatInput) {
      seasonCatInput.value = seasonState.categoryLabel || '';
    }
    refreshSeasonImagePreview();
    resetBodyScrollLock();
    seasonModal.classList.add('is-open');
    seasonModal.setAttribute('aria-hidden', 'false');
    seasonBackdrop.hidden = false;
    setTimeout(() => seasonCatInput?.focus(), 50);
  }

  function closeSeasonModal() {
    if (!seasonModal || !seasonBackdrop) return;
    seasonModal.classList.remove('is-open');
    seasonModal.setAttribute('aria-hidden', 'true');
    seasonBackdrop.hidden = true;
    resetBodyScrollLock();
  }

  window.openSeasonModal = openSeasonModal;

  const attachStockListener = () => {
    if (typeof window.subscribeOutOfStock === 'function') {
      window.subscribeOutOfStock((refs) => {
        const cleanRefs = Array.isArray(refs)
          ? refs.map((r) => String(r || '').trim()).filter(Boolean)
          : [];
        outOfStockSet = new Set(cleanRefs);
        syncCardsOutOfStockUI();
        renderArchivedProductsSection();
      });
    } else {
      setTimeout(attachStockListener, 150);
    }
  };
  attachStockListener();

  const attachArchiveListener = () => {
    if (typeof window.subscribeArchivedProducts === 'function') {
      window.subscribeArchivedProducts((refs) => {
        const cleanRefs = Array.isArray(refs)
          ? refs.map((r) => String(r || '').trim()).filter(Boolean)
          : [];
        archivedSet = new Set(cleanRefs);
        renderCatalogCards();
      });
    } else {
      setTimeout(attachArchiveListener, 150);
    }
  };
  attachArchiveListener();

  const attachSeasonListener = () => {
    if (typeof window.subscribeSeasonCatalog === 'function') {
      window.subscribeSeasonCatalog((data) => {
        seasonState = {
          categoryLabel: (data.categoryLabel || '').trim(),
          items: Array.isArray(data.items) ? data.items : [],
        };
        if (seasonCatInput && document.activeElement !== seasonCatInput) {
          seasonCatInput.value = seasonState.categoryLabel;
        }
        renderCatalogCards();
      });
    } else {
      setTimeout(attachSeasonListener, 150);
    }
  };
  attachSeasonListener();

  function openAdminModal() {
    if (!modal || !backdrop) return;
    closeSeasonModal();
    if (passError) passError.hidden = true;
    if (passInput) passInput.value = '';
    if (logoutBtn) {
      logoutBtn.hidden = !document.body.classList.contains('is-admin-mode');
    }
    resetBodyScrollLock();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    backdrop.hidden = false;
    setTimeout(() => passInput?.focus(), 50);
  }

  function closeAdminModal() {
    if (!modal || !backdrop) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    backdrop.hidden = true;
    resetBodyScrollLock();
  }

  trigger?.addEventListener('click', openAdminModal);
  closeBtn?.addEventListener('click', closeAdminModal);
  backdrop?.addEventListener('click', closeAdminModal);

  seasonCloseBtn?.addEventListener('click', closeSeasonModal);
  cancelSeasonModalBtn?.addEventListener('click', closeSeasonModal);
  seasonBackdrop?.addEventListener('click', closeSeasonModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAdminModal();
      closeSeasonModal();
      resetBodyScrollLock();
    }
  });

  window.addEventListener('pagehide', resetBodyScrollLock);
  window.addEventListener('beforeunload', resetBodyScrollLock);

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const val = (passInput?.value || '').trim();
    if (!val) return;

    try {
      if (typeof window.loginAdminApi === 'function') {
        await window.loginAdminApi(val);
      }
      sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      document.body.classList.add('is-admin-mode');
      if (logoutBtn) logoutBtn.hidden = false;
      if (passError) passError.hidden = true;
      closeAdminModal();
      syncSeasonFilterAndPlusBtn();
      renderArchivedProductsSection();
      showAdminToast('Modo administrador activado');
    } catch {
      if (passError) {
        passError.hidden = false;
        passInput?.select();
      }
    }
  });

  logoutBtn?.addEventListener('click', () => {
    if (typeof window.logoutAdminApi === 'function') {
      window.logoutAdminApi();
    }
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    document.body.classList.remove('is-admin-mode');
    if (logoutBtn) logoutBtn.hidden = true;
    closeSeasonModal();
    closeAdminModal();
    showAdminToast('Modo administrador cerrado');
  });

  seasonCatForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!document.body.classList.contains('is-admin-mode')) return;
    const nextLabel = (seasonCatInput?.value || '').trim();
    if (!nextLabel) {
      showAdminToast('Escribe un nombre para la categoría', true);
      return;
    }
    try {
      if (typeof window.saveSeasonCatalog === 'function') {
        await window.saveSeasonCatalog({
          categoryLabel: nextLabel,
          items: seasonState.items,
        });
      }
      seasonState.categoryLabel = nextLabel;
      renderCatalogCards();
      showAdminToast(`Categoría "${nextLabel}" guardada`);
    } catch (err) {
      console.error('Error guardando categoría de temporada:', err);
      showAdminToast('Error al guardar categoría', true);
    }
  });

  deleteSeasonCatBtn?.addEventListener('click', async () => {
    if (!document.body.classList.contains('is-admin-mode')) return;
    try {
      if (typeof window.saveSeasonCatalog === 'function') {
        await window.saveSeasonCatalog({
          categoryLabel: '',
          items: [],
        });
      }
      seasonState = { categoryLabel: '', items: [] };
      if (seasonCatInput) seasonCatInput.value = '';
      if (currentFilter === SEASON_CAT_SLUG) currentFilter = 'all';
      renderCatalogCards();
      closeSeasonModal();
      showAdminToast('Categoría de temporada eliminada');
    } catch (err) {
      console.error('Error eliminando categoría de temporada:', err);
      showAdminToast('Error al eliminar categoría', true);
    }
  });

  seasonProdForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!document.body.classList.contains('is-admin-mode')) return;

    const ref = (document.getElementById('spRef')?.value || '').trim();
    const name = (document.getElementById('spName')?.value || '').trim();
    const price = (document.getElementById('spPrice')?.value || '').trim();
    const tag = (document.getElementById('spTag')?.value || '').trim();
    const desc = (document.getElementById('spDesc')?.value || '').trim();
    const typedImg = (spImgInput?.value || '').trim();

    if (!ref || !name || !price || !desc) return;

    if (spSubmitBtn) {
      spSubmitBtn.disabled = true;
      spSubmitBtn.textContent = 'Publicando...';
    }

    try {
      let finalImg = typedImg;

      if (selectedSeasonFile) {
        if (typeof window.uploadSeasonImageToFirebase === 'function') {
          finalImg = await window.uploadSeasonImageToFirebase(selectedSeasonFile, ref);
        } else {
          finalImg = selectedSeasonDataUrl || (await compressImageFile(selectedSeasonFile));
        }
      }

      const activeLabel =
        (seasonCatInput?.value || '').trim() || seasonState.categoryLabel || 'Temporada';
      const newItem = { ref, name, price, desc, img: finalImg, tag };
      const nextItems = [...(seasonState.items || []), newItem];

      if (typeof window.saveSeasonCatalog === 'function') {
        await window.saveSeasonCatalog({
          categoryLabel: activeLabel,
          items: nextItems,
        });
      }

      seasonState.categoryLabel = activeLabel;
      seasonState.items = nextItems;
      seasonProdForm.reset();
      clearUploadedSeasonFile();
      closeSeasonModal();
      renderCatalogCards();
      showAdminToast(`Tarjeta ${ref} publicada en "${activeLabel}"`);
    } catch (err) {
      console.error('Error publicando tarjeta de temporada:', err);
      showAdminToast('Error al publicar tarjeta o subir imagen', true);
    } finally {
      if (spSubmitBtn) {
        spSubmitBtn.disabled = false;
        spSubmitBtn.textContent = 'Publicar tarjeta';
      }
    }
  });

  archivedGrid?.addEventListener('click', async (e) => {
    const restoreBtn = e.target.closest('[data-restore-product]');
    if (!restoreBtn) return;
    if (!document.body.classList.contains('is-admin-mode')) return;

    const ref = String(restoreBtn.dataset.restoreProduct || '').trim();
    if (!ref) return;

    restoreBtn.disabled = true;
    restoreBtn.textContent = 'Restaurando...';

    try {
      let confirmedRefs = null;
      if (typeof window.setProductArchived === 'function') {
        confirmedRefs = await window.setProductArchived(ref, false);
      }
      if (Array.isArray(confirmedRefs)) {
        archivedSet = new Set(confirmedRefs);
      } else {
        archivedSet.delete(ref);
      }
      renderCatalogCards();
      showAdminToast(`${ref} restaurado al catálogo visible para todos`);
    } catch (err) {
      console.error('Error restaurando producto:', err);
      showAdminToast('No se pudo restaurar el producto', true);
      restoreBtn.disabled = false;
      restoreBtn.textContent = 'Restaurar al catálogo';
    }
  });

  grid?.addEventListener('click', async (e) => {
    const hideBtn = e.target.closest('[data-archive-product]');
    if (hideBtn) {
      if (!document.body.classList.contains('is-admin-mode')) return;
      const ref = String(hideBtn.dataset.archiveProduct || '').trim();
      if (!ref) return;

      hideBtn.disabled = true;
      hideBtn.textContent = 'Quitando...';

      try {
        let confirmedRefs = null;
        if (typeof window.setProductArchived === 'function') {
          confirmedRefs = await window.setProductArchived(ref, true);
        }
        if (Array.isArray(confirmedRefs)) {
          archivedSet = new Set(confirmedRefs);
        } else {
          archivedSet.add(ref);
        }
        renderCatalogCards();
        showAdminToast(`${ref} quitado del catálogo y guardado en Ocultos (solo admin)`);
      } catch (err) {
        console.error('Error quitando producto del catálogo:', err);
        showAdminToast('No se pudo quitar el producto del catálogo', true);
        hideBtn.disabled = false;
        hideBtn.textContent = 'Quitar del catálogo';
      }
      return;
    }

    const deleteBtn = e.target.closest('[data-delete-season]');
    if (deleteBtn) {
      if (!document.body.classList.contains('is-admin-mode')) return;
      const refToDelete = deleteBtn.dataset.deleteSeason;
      const nextItems = (seasonState.items || []).filter((item) => item.ref !== refToDelete);
      try {
        if (typeof window.saveSeasonCatalog === 'function') {
          await window.saveSeasonCatalog({
            categoryLabel: seasonState.categoryLabel,
            items: nextItems,
          });
        }
        seasonState.items = nextItems;
        archivedSet.delete(refToDelete);
        renderCatalogCards();
        showAdminToast(`${refToDelete} eliminada de temporada`);
      } catch (err) {
        console.error('Error eliminando tarjeta de temporada:', err);
        showAdminToast('Error al eliminar tarjeta', true);
      }
      return;
    }

    const toggleBtn = e.target.closest('[data-toggle-stock]');
    if (!toggleBtn) return;
    if (!document.body.classList.contains('is-admin-mode')) return;

    const ref = String(toggleBtn.dataset.toggleStock || '').trim();
    if (!ref) return;

    const nextState = !isProductOutOfStock(ref);
    toggleBtn.disabled = true;
    toggleBtn.textContent = 'Guardando...';

    try {
      let confirmedRefs = null;
      if (typeof window.setProductOutOfStock === 'function') {
        confirmedRefs = await window.setProductOutOfStock(ref, nextState);
      }

      if (Array.isArray(confirmedRefs)) {
        outOfStockSet = new Set(confirmedRefs);
      } else if (nextState) {
        outOfStockSet.add(ref);
      } else {
        outOfStockSet.delete(ref);
      }

      showAdminToast(
        nextState
          ? `${ref} marcado como AGOTADO para todos hasta que admin lo quite`
          : `${ref} marcado como DISPONIBLE para todos`
      );
    } catch (err) {
      console.error('Error actualizando agotado:', err);
      showAdminToast(
        `No se guardó en base de datos (${err.code || err.message || 'revisa reglas de Firestore'})`,
        true
      );
    } finally {
      toggleBtn.disabled = false;
      syncCardsOutOfStockUI();
      renderArchivedProductsSection();
    }
  });
}

function startCatalogApp() {
  resetBodyScrollLock();
  initCatalog();
  initStockAndAdmin();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startCatalogApp);
} else {
  startCatalogApp();
}