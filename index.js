const WHATSAPP_NUM = "573104750582";

const cursos = [
  {
    titulo: "Auxiliar de Enfermería",
    area: "Salud",
    icono: "bi-heart-pulse-fill",
    desc: "Apoyo integral en cuidado del paciente, primeros auxilios y atención en servicios de salud."
  },
  {
    titulo: "Cosmetología y Estética Integral",
    area: "Estética",
    icono: "bi-stars",
    desc: "Cuidado facial, corporal y técnicas modernas de estética con enfoque profesional."
  },
  {
    titulo: "Auxiliar Servicios Farmacéuticos",
    area: "Salud",
    icono: "bi-capsule-pill",
    desc: "Dispensación de medicamentos, control de inventario y normatividad farmacéutica."
  },
  {
    titulo: "Auxiliar en Administración en Salud",
    area: "Salud",
    icono: "bi-hospital-fill",
    desc: "Facturación, admisión de usuarios y gestión administrativa en clínicas y EPS."
  },
  {
    titulo: "Auxiliar en Recursos Humanos",
    area: "Empresarial",
    icono: "bi-people-fill",
    desc: "Procesos de selección, contratación, nómina básica y bienestar laboral."
  },
  {
    titulo: "Seguridad laboral",
    area: "Industrial",
    icono: "bi-shield-check",
    desc: "Prevención de riesgos, normatividad de seguridad y salud en el trabajo."
  },
  {
    titulo: "Auxiliar Contable y Financiero",
    area: "Empresarial",
    icono: "bi-calculator-fill",
    desc: "Registros contables, conciliaciones, impuestos básicos y apoyo financiero."
  },
  {
    titulo: "Auxiliar Administrativo",
    area: "Empresarial",
    icono: "bi-briefcase-fill",
    desc: "Gestión documental, atención al cliente y herramientas de oficina."
  },
  {
    titulo: "Auxiliar en Primera Infancia",
    area: "Educación",
    icono: "bi-balloon-heart-fill",
    desc: "Estimulación, cuidado y acompañamiento pedagógico para niños y niñas."
  },
  {
    titulo: "Mercadeo y Ventas",
    area: "Comercial",
    icono: "bi-graph-up-arrow",
    desc: "Estrategias comerciales, atención al cliente y técnicas efectivas de venta."
  },
  {
    titulo: "Operador de Montacargas",
    area: "Logística",
    icono: "bi-truck-flatbed",
    desc: "Manejo seguro de montacargas, carga, descarga y normas de bodega."
  },
  {
    titulo: "Auxiliar de Bodega y Logística",
    area: "Logística",
    icono: "bi-box-seam-fill",
    desc: "Control de inventarios, almacenamiento, despachos y cadena de suministro."
  },
  {
    titulo: "Belleza y Peluquería Integral",
    area: "Estética",
    icono: "bi-scissors",
    desc: "Corte, peinado, colorimetría y cuidado capilar con práctica aplicada."
  }
];

function renderCursos() {
  const grid = document.querySelector("#cursosGrid");
  if (!grid) return;

  grid.innerHTML = cursos
    .map((curso) => {
      const msg = encodeURIComponent(
        `Hola, quiero información sobre el programa ${curso.titulo} del Instituto Técnico Llinasiano.`
      );
      return `
        <div class="col-12 col-sm-6 col-lg-4">
          <article class="course-card">
            <div>
              <div class="course-icon">
                <i class="bi ${curso.icono}"></i>
              </div>
              <span class="course-area">${curso.area}</span>
              <h3 class="course-title">${curso.titulo}</h3>
              <p class="course-desc">${curso.desc}</p>
            </div>
            <a href="https://wa.me/${WHATSAPP_NUM}?text=${msg}" target="_blank" rel="noopener noreferrer" class="course-link">
              <i class="bi bi-whatsapp"></i> Consultar programa
            </a>
          </article>
        </div>
      `;
    })
    .join("");
}

const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");
const links = document.querySelectorAll("[data-link]");
const sections = document.querySelectorAll(".page-section");

function mostrarSeccion(id) {
  sections.forEach((section) => {
    section.classList.toggle("is-visible", section.id === id);
  });

  document.querySelectorAll(".nav-links a").forEach((a) => {
    a.classList.toggle("active", a.dataset.link === id);
  });

  navLinks.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

links.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const id = link.dataset.link;
    mostrarSeccion(id);
    history.replaceState(null, "", `#${id}`);
  });
});

const hashInicial = window.location.hash.replace("#", "");
const existe = Array.from(sections).some((s) => s.id === hashInicial);
renderCursos();
mostrarSeccion(existe ? hashInicial : "inicio");

const contactForm = document.querySelector("#contactForm");
const contactMsg = document.querySelector("#contactMsg");

contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  contactMsg.textContent = "Mensaje listo para enviar (demo estática).";
  contactForm.reset();
});