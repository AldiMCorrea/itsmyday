/* Fotos de los regalos de Año Nuevo: se eligen por palabras de lo que pidió cada uno (assets/gifts/<nombre>.jpg).
   Los pedidos abiertos ("lo que sea", "sorpresa") llevan un paquete cerrado. Orígenes y licencias: assets/anio/fotos.json */
(() => {
const F = [[/lo que sea|lo que venga|ni idea|no s[eé]( |$)|sorpresa|^algo$/, null], [/pesta/, "a-pestanas"], [/mascarilla/, "a-mascara"], [/skincare|crema/, "a-skincare"], [/librer|cuaderno/, "k-journals"], [/mochila negra|cartera o mochila/, "a-negra"], [/mochil/, "k-backpack"], [/cartera|bolso/, "a-cartera"],
  [/arom[aá]tica/, "a-aroma"], [/planta/, "a-planta"], [/viola|guitarra/, "a-guitarra"], [/chocolate|bomb[oó]n/, "a-choco"], [/antiparra/, "k-goggles"], [/whisky/, "a-whisky"], [/boxer/, "a-boxer"], [/gorra/, "a-gorra"], [/p[aá]del/, "a-padel"], [/yoga/, "a-yoga"],
  [/pep+a|mu[ñn]ecas/, "k-dollhouse"], [/disco/, "a-disco"], [/zapa/, "a-zapas"], [/dinosaurio/, "k-raptor"], [/monopoly/, "a-monopoly"], [/teg\b/, "a-teg"], [/pantal[oó]n|short/, "a-short"], [/perfume/, "a-perfume"], [/rasti|ladrillo/, "k-bricks"], [/remera/, "a-remera"], [/pizarra/, "a-pizarra"]];
window.fotoDe = (label, i = 0) => { const l = String(label || "").trim().toLowerCase(), m = F.find(([re]) => re.test(l)); return m && m[1] ? m[1] : "a-paquete-" + (i * 3 % 8 + 1); };
})();
