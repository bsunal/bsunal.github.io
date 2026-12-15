
/*
 * FLOATING CONTACT DOCK
 *
 * Initial state:
 * Three labelled buttons in a horizontal pill
 * at the bottom centre of the viewport.
 *
 * Scrolled state:
 * Three icon-only buttons in a vertical dock
 * at the bottom left of the viewport.
 */

const dock = document.querySelector(".floating-contact");

const scrollThreshold = window.innerHeight * 0.65;

function updateContactDock() {

    if (!dock) return;

    const shouldMove = window.scrollY > scrollThreshold;

    dock.classList.toggle("is-scrolled", shouldMove);

}

window.addEventListener("scroll", updateContactDock, {
    passive: true
});

window.addEventListener("resize", updateContactDock);

updateContactDock();


/*
 * ACCORDION BEHAVIOUR
 *
 * Only one entry can remain expanded within
 * each section at a time.
 */

function setupAccordion(selector) {

    const entries = document.querySelectorAll(selector);

    entries.forEach(entry => {

        entry.addEventListener("toggle", () => {

            if (!entry.open) return;

            entries.forEach(otherEntry => {

                if (otherEntry !== entry) {
                    otherEntry.open = false;
                }

            });

        });

    });

}

setupAccordion(".project");
setupAccordion(".experience-entry");
