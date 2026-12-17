/*
 * FLOATING CONTACT DOCK
 */
const dock = document.querySelector(".floating-contact");

function updateContactDock() {
    if (!dock) return;
    dock.classList.toggle("is-scrolled", window.scrollY > window.innerHeight * 0.65);
}

window.addEventListener("scroll", updateContactDock, { passive: true });
window.addEventListener("resize", updateContactDock);
updateContactDock();


/*
 * ACCORDION BEHAVIOUR
 * Only one entry can remain expanded within each section.
 */
function setupAccordion(selector) {
    const entries = document.querySelectorAll(selector);

    entries.forEach(entry => {
        entry.addEventListener("toggle", () => {
            if (!entry.open) return;

            entries.forEach(otherEntry => {
                if (otherEntry !== entry) otherEntry.open = false;
            });
        });
    });
}

setupAccordion(".project");
setupAccordion(".experience-entry");


/*
 * SECTION NAVIGATION
 * Long sections are allowed to extend beyond the viewport.
 * Collapse their accordions only after the whole section has left view.
 */
const pageSections = [...document.querySelectorAll("main > section[id]")];
const navLinks = [...document.querySelectorAll(".topbar nav a")];

function collapseSection(section) {
    section.querySelectorAll("details[open]").forEach(entry => {
        entry.open = false;
    });
}

function updateActiveSection() {
    const referenceY = window.innerHeight * 0.35;
    let activeSection = pageSections[0];

    for (const section of pageSections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= referenceY && rect.bottom > referenceY) {
            activeSection = section;
            break;
        }
    }

    navLinks.forEach(link => {
        const active = link.getAttribute("href") === `#${activeSection.id}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    });
}

const sectionExitObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            collapseSection(entry.target);
        }
    });
}, { threshold: 0 });

pageSections.forEach(section => sectionExitObserver.observe(section));

window.addEventListener("scroll", updateActiveSection, { passive: true });
window.addEventListener("resize", updateActiveSection);
updateActiveSection();


/*
 * When navigation is used, close details in sections other than
 * the destination. The destination itself is left untouched.
 */
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        const targetId = link.getAttribute("href").slice(1);

        pageSections.forEach(section => {
            if (section.id !== targetId) collapseSection(section);
        });
    });
});
