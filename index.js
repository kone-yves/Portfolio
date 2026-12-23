// =========================================================
// APPARITION DES ÉLÉMENTS AU SCROLL
// =========================================================

// 1. Les éléments à faire apparaître
const elements = document.querySelectorAll(`
    .hero-texte, .hero-avatar,
    .titre-section, .apropos-role, .apropos-texte,
    .carte-competence, .carte-projet,
    .chiffres-liste,
    .contact-image, .contact-form,
    footer > div
`);

// 2. Le visiteur a-t-il demandé moins d'animations sur son appareil ?
const animationsReduites = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!animationsReduites && "IntersectionObserver" in window) {

    // 3. L'observateur prévient quand un élément entre dans l'écran
    const observateur = new IntersectionObserver((entrees) => {
        entrees.forEach((entree) => {
            if (entree.isIntersecting) {
                entree.target.classList.add("visible");
                observateur.unobserve(entree.target);   // une seule apparition par élément
            }
        });
    }, { threshold: 0.15 });   // se déclenche quand 15% de l'élément est visible

    // 4. On cache chaque élément, puis on le surveille
    elements.forEach((element) => {
        element.classList.add("reveal");
        observateur.observe(element);
    });

    // 5. Les cartes d'un même groupe apparaissent l'une après l'autre
    document.querySelectorAll(".competences, .projets-liste").forEach((groupe) => {
        [...groupe.children].forEach((carte, position) => {
            carte.style.animationDelay = `${position * 0.15}s`;
        });
    });
}

// =========================================================
// COMPTEURS : les chiffres montent de 0 jusqu'à leur valeur
// =========================================================

function compter(element, valeurFinale) {
    const duree = 2000;   // 2000 millisecondes = 2 secondes
    const depart = performance.now();

    function etape(maintenant) {
        // progression va de 0 (début) à 1 (fin)
        const progression = Math.min(Math.max((maintenant - depart) / duree, 0), 1);
        element.textContent = Math.round(progression * valeurFinale);

        if (progression < 1) {
            requestAnimationFrame(etape);   // on continue à l'image suivante
        }
    }
    requestAnimationFrame(etape);
}

if (!animationsReduites && "IntersectionObserver" in window) {

    const observateurCompteurs = new IntersectionObserver((entrees) => {
        entrees.forEach((entree) => {
            if (entree.isIntersecting) {
                compter(entree.target, Number(entree.target.dataset.valeur));
                observateurCompteurs.unobserve(entree.target);   // on compte une seule fois
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll(".compteur").forEach((compteur) => {
        compteur.dataset.valeur = compteur.textContent;   // on mémorise la valeur écrite dans le HTML
        compteur.textContent = "0";
        observateurCompteurs.observe(compteur);
    });
}
