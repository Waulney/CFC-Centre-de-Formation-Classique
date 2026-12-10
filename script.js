document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. DICTIONNAIRE TRILINGUE (FRANÇAIS, ANGLAIS, ESPAGNOL)
     ========================================================= */
  const translations = {
    fr: {
      brand_since: "Fondé en 1992 • 35 Ans Cap-Haïtien Rue 15 Q",
      nav_home: "Accueil",
      nav_about: "Notre Institution",
      nav_programs: "Cycles Académiques",
      nav_cfcl: "École de Langues (CFCL)",
      nav_admin: "Administration",
      nav_announcements: "Annonces",
      nav_admissions: "Inscriptions",
      nav_contact: "Contact",
      motto_short: "Amour • Honneur • Succès",

      hero_badge: "1992 – 2027 • 35 Ans d'Excellence Éducative",
      hero_title: "Centre de Formation Classique (CFC)",
      hero_subtitle:
        "De la 1ère Année Fondamentale au Nouveau Secondaire 4 (Terminale) — Former des citoyens intègres, compétents et ouverts sur le monde sous la devise : Amour, Honneur, Succès.",
      hero_cta_primary: "Renseignements & Inscriptions",
      hero_cta_secondary: "Découvrir le CFCL (Langues)",
      stat_founded: "Année de fondation",
      stat_levels: "Cursus complet",
      stat_schools: "Écoles intégrées (CFC & CFCL)",
      emblem_tagline: "Au Service du Pays • Kaytchotcho",

      about_kicker: "Identité & Mission",
      about_title: "Une Institution de Référence Depuis 1992",
      about_desc:
        "Implanté à Kaytchotcho, le Centre de Formation Classique accompagne la jeunesse haïtienne depuis plus de trois décennies avec rigueur académique, encadrement moral et ouverture culturelle.",
      about_c1_title: "Excellence Académique",
      about_c1_text:
        "Un programme structuré conforme aux exigences du Ministère de l'Éducation Nationale, préparant rigoureusement les élèves aux examens officiels de la 9e A.F. et du Baccalauréat (NSIV).",
      about_c2_title: "Valeurs & Discipline",
      about_c2_text:
        "Guidés par nos piliers — Amour, Honneur et Succès — nous cultivons le respect mutuel, le sens des responsabilités et le dépassement de soi au quotidien.",
      about_c3_title: "Encadrement Personnalisé",
      about_c3_text:
        "Un corps professoral qualifié et attentif assure un suivi régulier de chaque apprenant afin de révéler son plein potentiel intellectuel et humain.",

      prog_kicker: "Parcours Scolaire",
      prog_title: "De la 1ère Année au Nouveau Secondaire 4 (NSIV)",
      prog_desc:
        "Un cheminement continu et cohérent conçu pour bâtir des bases solides dès l'enfance jusqu'à l'entrée à l'université.",
      prog_1_badge: "1er & 2e Cycles Fondamentaux",
      prog_1_title: "Enseignement Primaire (1re à 6e A.F.)",
      prog_1_text:
        "Acquisition méthodique de la lecture, de l'écriture, du calcul, des sciences d'observation et de l'instruction civique dans un cadre bienveillant et stimulant.",
      prog_1_li1: "Maîtrise du français, du créole et initiation aux langues",
      prog_1_li2: "Logique mathématique et éveil scientifique",
      prog_1_li3: "Éducation morale, artistique et citoyenne",

      prog_2_badge: "3e Cycle Fondamental",
      prog_2_title: "Fondamental Supérieur (7e à 9e A.F.)",
      prog_2_text:
        "Approfondissement disciplinaire, développement de l'esprit analytique et préparation intensive aux épreuves officielles de fin d'études fondamentales.",
      prog_2_li1: "Sciences expérimentales, mathématiques et littérature",
      prog_2_li2: "Méthodologie de travail et ateliers dirigés",
      prog_2_li3: "Préparation ciblée aux examens d'État de 9e A.F.",

      prog_3_badge: "Secondaire Rénové",
      prog_3_title: "Nouveau Secondaire (NSI à NSIV / Terminale)",
      prog_3_text:
        "Consolidation des savoirs scientifiques, littéraires et économiques pour mener nos finissants de Terminale (NSIV) vers la réussite au Baccalauréat.",
      prog_3_li1: "Filières sciences, mathématiques, lettres et gestion",
      prog_3_li2: "Examens blancs périodiques et orientation universitaire",
      prog_3_li3: "Leadership, éloquence et culture générale",

      cfcl_pill: "Département Spécialisé • Anglais & Espagnol",
      cfcl_title: "CFCL — Centre de Formation Classique en Langues",
      cfcl_intro:
        "Au sein même du Centre de Formation Classique, le CFCL est une école dédiée exclusivement à l'apprentissage intensif et pratique de l'Anglais et de l'Espagnol, reconnue pour l'originalité et l'efficacité de son approche pédagogique.",
      cfcl_f1_title: "Patronage d'Institutions Internationales",
      cfcl_f1_text:
        "Le CFCL bénéficie du patronage et de l'appui d'institutions internationales, garantissant des standards élevés d'enseignement linguistique et une reconnaissance académique solide.",
      cfcl_f2_title: "Enseignements Pratiques et Différents",
      cfcl_f2_text:
        "Loin des méthodes purement théoriques, notre pédagogie privilégie l'immersion orale active, les simulations professionnelles, les débats et la communication en situation réelle dès les premiers cours.",
      cfcl_f3_title: "Voyage d'Immersion en Fin de Session",
      cfcl_f3_text:
        "À l'issue de la session, le CFCL organise un voyage éducatif et culturel dans des pays où l'anglais ou l'espagnol sont parlés nativement, permettant aux étudiants de pratiquer la langue sur le terrain.",
      cfcl_f4_title: "Programmes Anglais & Espagnol Tous Niveaux",
      cfcl_f4_text:
        "Cursus structurés par niveaux (Débutant, Intermédiaire, Avancé) ouverts aux élèves du CFC ainsi qu'aux jeunes et adultes souhaitant maîtriser deux langues internationales majeures.",
      cfcl_note:
        "Espace d'information institutionnelle — Pour toute demande d'admission au CFCL, veuillez consulter les coordonnées officielles dans la section Inscriptions ci-dessous.",

      admin_kicker: "Gouvernance & Direction",
      admin_title: "Administration de l'École",
      admin_desc:
        "Une équipe dirigeante expérimentée dédiée à la rigueur administrative, à l'excellence pédagogique et à l'épanouissement des élèves.",
      admin_role_1: "PDG, Administrateur Comptable Agréé",
      admin_bio_1:
        "Assure la direction générale, la gestion stratégique et la gouvernance financière de l'institution dans le respect des valeurs fondatrices de 1992.",
      admin_role_2: "Directeur Académique",
      admin_bio_2:
        "Supervise la planification pédagogique, l'encadrement du corps enseignant et le suivi des programmes du fondamental au Nouveau Secondaire 4.",
      admin_role_3: "Directrice Primaire",
      admin_bio_3:
        "Coordone les activités éducatives et l'accompagnement quotidien des élèves du cycle primaire afin d'assurer des bases solides et harmonieuses.",

      ann_kicker: "Actualités & Vie Scolaire",
      ann_title: "Annonces & Événements",
      ann_empty_title: "Rien à afficher pour ce moment",
      ann_empty_sub: "Les événements à venir s’afficheront ici.",

      adm_kicker: "Admissions CFC & CFCL",
      adm_title: "Inscriptions — École Classique & École de Langues",
      adm_desc:
        "Les inscriptions concernent l'ensemble des classes du Centre de Formation Classique (CFC : 1re Année à NSIV) ainsi que les sessions du Centre de Formation Classique en Langues (CFCL : Anglais & Espagnol).",
      adm_docs_title: "Pièces généralement requises au secrétariat",
      adm_doc_1: "Acte de naissance ou extrait des archives nationales",
      adm_doc_2: "Dernier bulletin scolaire ou relevé de notes officiel (pour le CFC)",
      adm_doc_3: "Deux (2) photos d'identité récentes",
      adm_doc_4: "Test de classement linguistique sur place (pour le CFCL)",
      adm_cta_heading: "Pour plus d’informations appelez ou écrivez au numéro :",
      copy_email: "Copier l'email",

      contact_kicker: "Nous Joindre",
      contact_title: "Contact & Coordonnées Officielles",
      contact_desc:
        "Notre secrétariat est à votre disposition pour répondre à toutes vos questions concernant le CFC et le CFCL.",
      contact_phones_title: "Lignes Téléphoniques & WhatsApp",
      contact_email_title: "Courrier Électronique",
      contact_social_title: "Réseaux & Canaux Officiels",
      contact_social_desc: "Suivez l'actualité du CFC et du CFCL sur nos plateformes officielles :",

      footer_sub: "École Primaire, Secondaire (1re à NSIV) & CFCL (Langues)",
      footer_motto: "Fondé en 1992 • Kaytchotcho — Amour, Honneur, Succès • Au Service du Pays.",
      footer_nav_title: "Navigation Rapide",
      footer_contact_title: "Contact Officiel",
      footer_rights: "Tous droits réservés.",
      toast_copied: "Adresse email copiée : cfc1992@yahoo.fr"
    },

    en: {
      brand_since: "Founded in 1992 • 35 Years",
      nav_home: "Home",
      nav_about: "Our Institution",
      nav_programs: "Academic Cycles",
      nav_cfcl: "Language School (CFCL)",
      nav_admin: "Administration",
      nav_announcements: "Announcements",
      nav_admissions: "Admissions",
      nav_contact: "Contact",
      motto_short: "Love • Honor • Success",

      hero_badge: "1992 – 2027 • 35 Years of Educational Excellence",
      hero_title: "Centre de Formation Classique (CFC)",
      hero_subtitle:
        "From 1st Grade to Nouveau Secondaire 4 (Senior Year) — Shaping upright, skilled, and globally minded citizens under our motto: Love, Honor, Success.",
      hero_cta_primary: "Information & Admissions",
      hero_cta_secondary: "Explore CFCL (Languages)",
      stat_founded: "Year Founded",
      stat_levels: "Full Curriculum",
      stat_schools: "Integrated Schools (CFC & CFCL)",
      emblem_tagline: "Serving the Nation • Kaytchotcho",

      about_kicker: "Identity & Mission",
      about_title: "A Benchmark Institution Since 1992",
      about_desc:
        "Located in Kaytchotcho, the Centre de Formation Classique has guided Haitian youth for over three decades with academic rigor, moral mentorship, and cultural openness.",
      about_c1_title: "Academic Excellence",
      about_c1_text:
        "A structured curriculum aligned with Ministry of National Education standards, thoroughly preparing students for the official 9th Grade and Baccalaureate (NSIV) exams.",
      about_c2_title: "Values & Discipline",
      about_c2_text:
        "Guided by our pillars — Love, Honor, and Success — we foster mutual respect, accountability, and personal excellence every day.",
      about_c3_title: "Personalized Mentorship",
      about_c3_text:
        "A qualified and attentive faculty closely monitors each student's progress to unlock their full intellectual and human potential.",

      prog_kicker: "Academic Pathway",
      prog_title: "From 1st Grade to Nouveau Secondaire 4 (NSIV)",
      prog_desc:
        "A cohesive educational journey designed to build strong foundations from childhood through university readiness.",
      prog_1_badge: "1st & 2nd Fundamental Cycles",
      prog_1_title: "Primary Education (Grades 1 to 6)",
      prog_1_text:
        "Methodical acquisition of reading, writing, mathematics, observational sciences, and civic education in a supportive, stimulating environment.",
      prog_1_li1: "Proficiency in French, Creole, and early language introduction",
      prog_1_li2: "Mathematical logic and scientific discovery",
      prog_1_li3: "Moral, artistic, and civic education",

      prog_2_badge: "3rd Fundamental Cycle",
      prog_2_title: "Upper Fundamental (Grades 7 to 9)",
      prog_2_text:
        "Subject-matter deepening, analytical thinking development, and intensive preparation for official end-of-fundamental examinations.",
      prog_2_li1: "Experimental sciences, mathematics, and literature",
      prog_2_li2: "Study methodology and supervised workshops",
      prog_2_li3: "Targeted preparation for 9th Grade State exams",

      prog_3_badge: "Reformed Secondary",
      prog_3_title: "Nouveau Secondaire (NSI to NSIV / Senior Year)",
      prog_3_text:
        "Consolidation of scientific, literary, and economic knowledge to lead our NSIV graduating class to Baccalaureate success.",
      prog_3_li1: "Tracks in sciences, mathematics, humanities, and management",
      prog_3_li2: "Periodic mock exams and university guidance",
      prog_3_li3: "Leadership, public speaking, and general culture",

      cfcl_pill: "Specialized Department • English & Spanish",
      cfcl_title: "CFCL — Centre de Formation Classique en Langues",
      cfcl_intro:
        "Within the Centre de Formation Classique, CFCL is a dedicated language school specializing in intensive, practical English and Spanish training, renowned for its distinctive teaching approach.",
      cfcl_f1_title: "Sponsored by International Institutions",
      cfcl_f1_text:
        "CFCL is backed and sponsored by international institutions, ensuring high linguistic teaching standards and strong academic credibility.",
      cfcl_f2_title: "Practical & Distinctive Teaching Methods",
      cfcl_f2_text:
        "Going beyond purely theoretical lessons, our pedagogy emphasizes active oral immersion, professional simulations, debates, and real-world communication from day one.",
      cfcl_f3_title: "End-of-Session Immersion Trip",
      cfcl_f3_text:
        "At the end of the session, CFCL organizes an educational and cultural trip to native English- or Spanish-speaking countries so students can practice in real-life environments.",
      cfcl_f4_title: "English & Spanish Programs for All Levels",
      cfcl_f4_text:
        "Structured tracks (Beginner, Intermediate, Advanced) open to CFC students as well as youth and adults seeking fluency in two major global languages.",
      cfcl_note:
        "Institutional information notice — For CFCL admission inquiries, please use the official phone numbers and email listed in the Admissions section below.",

      admin_kicker: "Governance & Leadership",
      admin_title: "School Administration",
      admin_desc:
        "An experienced leadership team committed to administrative rigor, pedagogical excellence, and student growth.",
      admin_role_1: "CEO, Chartered Accountant Administrator",
      admin_bio_1:
        "Leads overall executive direction, strategic management, and financial governance in alignment with the founding values of 1992.",
      admin_role_2: "Academic Director",
      admin_bio_2:
        "Oversees curriculum planning, faculty supervision, and academic standards from Primary through Nouveau Secondaire 4.",
      admin_role_3: "Primary School Director",
      admin_bio_3:
        "Coordinates educational activities and daily student support across the primary cycle to ensure strong, balanced foundations.",

      ann_kicker: "News & Campus Life",
      ann_title: "Announcements & Events",
      ann_empty_title: "Nothing to display at the moment",
      ann_empty_sub: "Upcoming events will be displayed here.",

      adm_kicker: "CFC & CFCL Admissions",
      adm_title: "Admissions — Classical School & Language School",
      adm_desc:
        "Admissions cover all grades at Centre de Formation Classique (CFC: Grade 1 to NSIV) as well as sessions at Centre de Formation Classique en Langues (CFCL: English & Spanish).",
      adm_docs_title: "Documents typically requested at the registrar's office",
      adm_doc_1: "Birth certificate or national archives extract",
      adm_doc_2: "Latest school report card or official transcript (for CFC)",
      adm_doc_3: "Two (2) recent ID photos",
      adm_doc_4: "On-site language placement assessment (for CFCL)",
      adm_cta_heading: "For more information, call or message:",
      copy_email: "Copy email",

      contact_kicker: "Reach Out",
      contact_title: "Contact & Official Details",
      contact_desc:
        "Our administrative office is available to answer all your questions regarding CFC and CFCL.",
      contact_phones_title: "Phone & WhatsApp Lines",
      contact_email_title: "Electronic Mail",
      contact_social_title: "Official Social Channels",
      contact_social_desc: "Follow updates from CFC and CFCL on our official channels:",

      footer_sub: "Primary, Secondary School (Grade 1 to NSIV) & CFCL (Languages)",
      footer_motto: "Founded in 1992 • Kaytchotcho — Love, Honor, Success • Serving the Nation.",
      footer_nav_title: "Quick Navigation",
      footer_contact_title: "Official Contact",
      footer_rights: "All rights reserved.",
      toast_copied: "Email copied: cfc1992@yahoo.fr"
    },

    es: {
      brand_since: "Fundado en 1992 • 35 Años",
      nav_home: "Inicio",
      nav_about: "Nuestra Institución",
      nav_programs: "Ciclos Académicos",
      nav_cfcl: "Escuela de Idiomas (CFCL)",
      nav_admin: "Administración",
      nav_announcements: "Anuncios",
      nav_admissions: "Inscripciones",
      nav_contact: "Contacto",
      motto_short: "Amor • Honor • Éxito",

      hero_badge: "1992 – 2027 • 35 Años de Excelencia Educativa",
      hero_title: "Centre de Formation Classique (CFC)",
      hero_subtitle:
        "Desde 1.er Grado hasta Nouveau Secondaire 4 (Bachillerato) — Formando ciudadanos íntegros, competentes y abiertos al mundo bajo el lema: Amor, Honor, Éxito.",
      hero_cta_primary: "Información e Inscripciones",
      hero_cta_secondary: "Conocer el CFCL (Idiomas)",
      stat_founded: "Año de fundación",
      stat_levels: "Currículo completo",
      stat_schools: "Escuelas integradas (CFC y CFCL)",
      emblem_tagline: "Al Servicio del País • Kaytchotcho",

      about_kicker: "Identidad y Misión",
      about_title: "Una Institución de Referencia Desde 1992",
      about_desc:
        "Ubicado en Kaytchotcho, el Centre de Formation Classique acompaña a la juventud haitiana desde hace más de tres décadas con rigor académico, formación moral y apertura cultural.",
      about_c1_title: "Excelencia Académica",
      about_c1_text:
        "Un programa estructurado conforme a las normas del Ministerio de Educación Nacional, preparando rigurosamente a los estudiantes para los exámenes oficiales de 9.º grado y Bachillerato (NSIV).",
      about_c2_title: "Valores y Disciplina",
      about_c2_text:
        "Guiados por nuestros pilares — Amor, Honor y Éxito — cultivamos el respeto mutuo, la responsabilidad y la superación personal cada día.",
      about_c3_title: "Acompañamiento Personalizado",
      about_c3_text:
        "Un cuerpo docente calificado y atento realiza un seguimiento continuo de cada estudiante para desarrollar todo su potencial intelectual y humano.",

      prog_kicker: "Trayectoria Escolar",
      prog_title: "De 1.er Grado a Nouveau Secondaire 4 (NSIV)",
      prog_desc:
        "Un recorrido educativo continuo diseñado para construir bases sólidas desde la infancia hasta el ingreso universitario.",
      prog_1_badge: "1.er y 2.º Ciclos Fundamentales",
      prog_1_title: "Educación Primaria (1.º a 6.º Grado)",
      prog_1_text:
        "Adquisición metódica de lectura, escritura, cálculo, ciencias naturales y educación cívica en un entorno acogedor y estimulante.",
      prog_1_li1: "Dominio del francés, criollo e iniciación a idiomas",
      prog_1_li2: "Lógica matemática y descubrimiento científico",
      prog_1_li3: "Educación moral, artística y ciudadana",

      prog_2_badge: "3.er Ciclo Fundamental",
      prog_2_title: "Fundamental Superior (7.º a 9.º Grado)",
      prog_2_text:
        "Profundización disciplinaria, desarrollo del pensamiento analítico y preparación intensiva para los exámenes oficiales fundamentales.",
      prog_2_li1: "Ciencias experimentales, matemáticas y literatura",
      prog_2_li2: "Metodología de estudio y talleres guiados",
      prog_2_li3: "Preparación enfocada en los exámenes estatales de 9.º grado",

      prog_3_badge: "Secundaria Renovada",
      prog_3_title: "Nouveau Secondaire (NSI a NSIV / Último Año)",
      prog_3_text:
        "Consolidación de conocimientos científicos, literarios y económicos para guiar a nuestros graduandos de NSIV hacia el éxito en el Bachillerato.",
      prog_3_li1: "Áreas de ciencias, matemáticas, letras y gestión",
      prog_3_li2: "Exámenes simulacro periódicos y orientación universitaria",
      prog_3_li3: "Liderazgo, oratoria y cultura general",

      cfcl_pill: "Departamento Especializado • Inglés y Español",
      cfcl_title: "CFCL — Centre de Formation Classique en Langues",
      cfcl_intro:
        "Dentro del mismo Centre de Formation Classique, el CFCL es una escuela dedicada exclusivamente al aprendizaje intensivo y práctico de Inglés y Español, reconocida por su enfoque pedagógico diferente.",
      cfcl_f1_title: "Patrocinio de Instituciones Internacionales",
      cfcl_f1_text:
        "El CFCL cuenta con el patrocinio y respaldo de instituciones internacionales, garantizando altos estándares de enseñanza lingüística y solidez académica.",
      cfcl_f2_title: "Enseñanza Práctica y Diferente",
      cfcl_f2_text:
        "Más allá de la teoría tradicional, nuestra metodología prioriza la inmersión oral activa, simulaciones profesionales, debates y comunicación en situaciones reales.",
      cfcl_f3_title: "Viaje de Inmersión al Final de la Sesión",
      cfcl_f3_text:
        "Al finalizar la sesión, el CFCL organiza un viaje educativo y cultural a países de habla nativa inglesa o española para practicar el idioma en el terreno.",
      cfcl_f4_title: "Programas de Inglés y Español Todos los Niveles",
      cfcl_f4_text:
        "Cursos estructurados (Básico, Intermedio, Avanzado) abiertos tanto a alumnos del CFC como a jóvenes y adultos que desean dominar dos idiomas internacionales clave.",
      cfcl_note:
        "Espacio informativo institucional — Para consultas de admisión al CFCL, utilice los contactos oficiales en la sección Inscripciones.",

      admin_kicker: "Gobernanza y Dirección",
      admin_title: "Administración de la Escuela",
      admin_desc:
        "Un equipo directivo experimentado comprometido con el rigor administrativo, la excelencia pedagógica y el desarrollo integral de los alumnos.",
      admin_role_1: "CEO, Administrador Contador Autorizado",
      admin_bio_1:
        "Dirige la gestión general, estratégica y financiera de la institución en fidelidad con los valores fundacionales de 1992.",
      admin_role_2: "Director Académico",
      admin_bio_2:
        "Supervisa la planificación pedagógica, el cuerpo docente y el seguimiento académico desde primaria hasta Nouveau Secondaire 4.",
      admin_role_3: "Directora de Primaria",
      admin_bio_3:
        "Coordina las actividades educativas y el acompañamiento diario de los estudiantes de primaria para asegurar bases firmes.",

      ann_kicker: "Actualidad y Vida Escolar",
      ann_title: "Anuncios y Eventos",
      ann_empty_title: "Nada que mostrar por el momento",
      ann_empty_sub: "Los próximos eventos se mostrarán aquí.",

      adm_kicker: "Admisiones CFC y CFCL",
      adm_title: "Inscripciones — Escuela Clásica y Escuela de Idiomas",
      adm_desc:
        "Las inscripciones abarcan todos los grados del Centre de Formation Classique (CFC: 1.er Grado a NSIV) así como las sesiones del Centre de Formation Classique en Langues (CFCL: Inglés y Español).",
      adm_docs_title: "Documentos habitualmente requeridos en secretaría",
      adm_doc_1: "Acta de nacimiento o extracto de archivos nacionales",
      adm_doc_2: "Último boletín escolar o certificado oficial de notas (para CFC)",
      adm_doc_3: "Dos (2) fotografías tamaño carné recientes",
      adm_doc_4: "Prueba de nivelación lingüística presencial (para CFCL)",
      adm_cta_heading: "Para más información llame o escriba al número:",
      copy_email: "Copiar correo",

      contact_kicker: "Contáctenos",
      contact_title: "Contacto y Datos Oficiales",
      contact_desc:
        "Nuestra secretaría está a su disposición para responder cualquier consulta sobre el CFC y el CFCL.",
      contact_phones_title: "Líneas Telefónicas y WhatsApp",
      contact_email_title: "Correo Electrónico",
      contact_social_title: "Redes y Canales Oficiales",
      contact_social_desc: "Siga las novedades del CFC y del CFCL en nuestras plataformas oficiales:",

      footer_sub: "Escuela Primaria, Secundaria (1.º a NSIV) y CFCL (Idiomas)",
      footer_motto: "Fundado en 1992 • Kaytchotcho — Amor, Honor, Éxito • Al Servicio del País.",
      footer_nav_title: "Navegación Rápida",
      footer_contact_title: "Contacto Oficial",
      footer_rights: "Todos los derechos reservados.",
      toast_copied: "Correo copiado: cfc1992@yahoo.fr"
    }
  };

  let currentLang = localStorage.getItem("cfc_lang") || "fr";

  function applyLanguage(lang) {
    currentLang = translations[lang] ? lang : "fr";
    localStorage.setItem("cfc_lang", currentLang);
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (translations[currentLang][key]) {
        el.textContent = translations[currentLang][key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
    });
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  applyLanguage(currentLang);

  /* =========================================================
     2. MODE NUIT / JOUR (SWITCHABLE)
     ========================================================= */
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const savedTheme = localStorage.getItem("cfc_theme") || "light";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("cfc_theme", theme);
    if (theme === "dark") {
      themeIcon.classList.remove("fa-moon");
      themeIcon.classList.add("fa-sun");
    } else {
      themeIcon.classList.remove("fa-sun");
      themeIcon.classList.add("fa-moon");
    }
  }

  applyTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });

  /* =========================================================
     3. SIDEBAR RESPONSIVE & LIEN ACTIF AU DÉFILEMENT
     ========================================================= */
  const sidebar = document.getElementById("sidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");
  const menuToggle = document.getElementById("menuToggle");
  const sidebarClose = document.getElementById("sidebarClose");
  const navLinks = document.querySelectorAll(".sidebar-nav .nav-link");

  function openSidebar() {
    sidebar.classList.add("open");
    sidebarOverlay.classList.add("active");
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("active");
  }

  menuToggle.addEventListener("click", openSidebar);
  sidebarClose.addEventListener("click", closeSidebar);
  sidebarOverlay.addEventListener("click", closeSidebar);

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
      closeSidebar();
    });
  });

  // Mise à jour automatique du lien actif dans la sidebar au scroll
  const sections = document.querySelectorAll("main section[id]");
  window.addEventListener("scroll", () => {
    let currentSectionId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 140;
      if (window.scrollY >= top) {
        currentSectionId = sec.getAttribute("id");
      }
    });

    if (currentSectionId) {
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${currentSectionId}`
        );
      });
    }
  });

  /* =========================================================
     4. COPIE DE L'ADRESSE EMAIL EN UN CLIC
     ========================================================= */
  const copyButtons = document.querySelectorAll(".btn-copy-email");
  const toast = document.getElementById("copyToast");
  const toastMessage = document.getElementById("toastMessage");
  let toastTimeout;

  function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email") || "cfc1992@yahoo.fr";
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const tempInput = document.createElement("input");
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      showToast(translations[currentLang].toast_copied);
    });
  });

  /* =========================================================
     5. ANNÉE DYNAMIQUE DANS LE PIED DE PAGE
     ========================================================= */
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});
