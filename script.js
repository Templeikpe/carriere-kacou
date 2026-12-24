// ===== Préloader, navigation, langue, recherche =====
(function() {
    var GS_VISITORS_URL = 'VOTRE_NOUVELLE_URL_ICI';
    // Evite de compter plusieurs fois la meme visite (session)
    if (sessionStorage.getItem('spg_visited')) return;
    sessionStorage.setItem('spg_visited', '1');

    // Detecte la langue du navigateur
    var lang = navigator.language || navigator.userLanguage || '—';
    // Detecte l'heure locale
    var now = new Date().toLocaleString('fr-FR');
    // Page d'entree
    var page = window.location.href;
    // Referent
    var ref = document.referrer || 'Direct';
    // Ecran
    var screen_size = window.screen.width + 'x' + window.screen.height;
    // Appareil
    var ua = navigator.userAgent;
    var device = /Mobi|Android/i.test(ua) ? 'Mobile' : 'Desktop';

    var data = {
        type:    'visiteur',
        date:    now,
        langue:  lang,
        appareil: device,
        ecran:   screen_size,
        referent: ref,
        page:    page
    };

    fetch(GS_VISITORS_URL, {
        method:  'POST',
        mode:    'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(data)
    }).catch(function(){});
})();


// ===== Logique principale du site (calculateur, devis, carte, fiches techniques) =====
// ===============================================================
// TRANSLATIONS — FR / EN / DE
// ===============================================================
const TRANS = {
  fr: {
    loading:"Chargement...",
    nav_home:"Accueil",nav_about:"À Propos",nav_products:"Catalogue",nav_careers:"Carrières",nav_contact:"Contact",nav_portal:"PORTAIL CLIENT",
    hero_tagline:"Fournisseur de sable de qualité · Abidjan · Côte d'Ivoire",
    hero_title1:"N°1 DU SABLE",hero_title2:"DE LAGUNE",
    hero_sub:"Extraction lagunaire certifiée et granulats de haute qualité pour les grands projets d'infrastructure en Afrique de l'Ouest.",
    hero_cta1:"Découvrir nos Produits",hero_cta2:"Devis Express",scroll:"Défiler",
    about_tagline:"Number One du Sable de Lagune · Depuis 2016",about_title1:"PLUS QU'UNE",about_title2:"CARRIÈRE",about_title3:"UNE MISSION",
    about_p1:"Carrière Kacou opère depuis 2016 dans le secteur de l'extraction et de la commercialisation de sable de lagune. Notre expertise se concentre sur la fourniture de sable lagunaire lavé et de granulats concassés répondant aux normes de construction les plus strictes.",
    about_p2:"Nous disposons de notre propre flotte logistique et de laboratoires intégrés pour garantir un taux de sel de 0% et une granulométrie parfaite pour vos bétons armés.",
    stat1:"ANNÉES D'EXPÉRIENCE",stat2:"CERTIFICATION QUALITÉ",stat3:"CHANTIERS RÉALISÉS",stat4:"CAMIONS EN FLOTTE",
    cnt1:"Tonnes / Jour",cnt2:"% Clients Satisfaits",cnt3:"Ans d'Expérience",cnt4:"Employés",
    team_tagline:"Gouvernance · Leadership",team_title1:"DIRECTION",team_title2:"GÉNÉRALE",
    bio_jean_role:"Fondatrice &amp; Présidente Directrice Générale",bio_jean_short:"Visionnaire du secteur minier avec 17 ans d'expertise en Afrique de l'Ouest.",
    bio_jean_long:"Kacou Marie-Ange Barbara est la fondatrice et Présidente Directrice Générale de CARRIÈRE KACOU. Visionnaire du secteur minier, elle apporte 17 ans d'expertise dans l'industrie extractive en Afrique de l'Ouest.",
    bio_sarah_role:"Directeur des Opérations",bio_sarah_short:"Expert en optimisation logistique et gestion des sites d'extraction. Dirige l'ensemble des opérations logistiques et de production de Carrière Kacou.",
    bio_sarah_long:"Ikpekaogu Simon est Directeur des Opérations de CARRIÈRE KACOU. Expert en optimisation logistique et en gestion des sites d'extraction, il dirige l'ensemble des opérations logistiques et de production de l'entreprise.",
    bio_marc_role:"Directeur Technique",bio_marc_short:"Supervise les opérations de dragage, planifie les travaux et définit les méthodes d'extraction. Contrôle la qualité du sable extrait.",
    bio_marc_long:"Temple Chibuzo est Directeur Technique de CARRIÈRE KACOU. Il supervise les opérations de dragage, planifie les travaux et définit les méthodes d'extraction. Il contrôle également la qualité du sable extrait.",
    click_bio:"VOIR BIO →",back:"Retour",
    divider_tagline:"Notre Engagement",divider_title:"QUALITÉ CERTIFIÉE,",divider_title2:"LIVRAISON GARANTIE",divider_cta:"Demander un Devis",
    prod_tagline:"Ressources Certifiées · Normes LBTP",prod_title1:"CATALOGUE",prod_title2:"TECHNIQUE",
    badge_certified:"CERTIFIÉ LBTP",badge_bulk:"VRAC DISPONIBLE",badge_new:"Nouveau",badge_lab:"Laboratoire",badge_cdd:"CDD 12 mois",
    btn_spec:"FICHE TECH.",btn_order:"COMMANDER",
    p1_name:"SABLE LAGUNAIRE 0/2",p1_desc:"Sable de dragage lavé pour enduits et mortiers fins.",
    p2_name:"GRAVIER CONCASSÉ 5/15",p2_desc:"Granulat haute résistance pour dalles et structures.",
    p3_name:"SABLE DE REMBLAI",p3_desc:"Sable brut pour stabilisation de terrains.",
    p4_name:"GRAVIER CONCASSÉ 0/5",p4_desc:"Granulat fin concassé pour sous-couches, plateformes compactées et fabrication de blocs.",
    p5_name:"GRAVIER CONCASSÉ 5/25",p5_desc:"Granulat concassé pour béton, dalles, fondations et voirie.",
    spec_use_base:"Sous-couche & Plateforme",spec_use_road:"Béton & Voirie",
    spec_density:"Densité",spec_salt:"Taux de Sel",spec_color:"Couleur",spec_color1:"Ocre Clair",
    spec_hard:"Dureté",spec_use:"Usage",spec_concrete:"Béton Armé",spec_origin:"Origine",spec_vridi:"Carrière Songon Binbresso",spec_qty:"Quantité",spec_qty_gravier:"5 à 60 tonnes",
    spec_cap:"Capacité",spec_unlimited:"Illimitée",spec_delivery:"Livraison",spec_truck:"Vrac / Camion",spec_price:"Prix",spec_quote:"Sur Devis",
    dl_btn:"TÉLÉCHARGER LA FICHE TECHNIQUE",
    faq_tagline:"Savoir-Faire · Expertise",faq_title1:"QUESTIONS",faq_title2:"FRÉQUENTES",
    faq1_q:"Quelles sont les normes de vos sables ?",faq1_a:"Tous nos sables sont conformes à la norme NF P 18-545. Ils subissent des tests granulométriques et chimiques hebdomadaires au LBTP pour garantir une qualité optimale pour vos projets de construction.",
    faq2_q:"Comment fonctionne la livraison ?",faq2_a:"Nous opérons une flotte de 50 camions-bennes de 25 à 40 tonnes. La livraison est effectuée 24h/24 et 7j/7 pour éviter toute interruption de chantier.",
    faq3_q:"Puis-je commander par téléphone ?",faq3_a:"Oui, notre service commercial est disponible du lundi au samedi. Pour un suivi précis, nous recommandons également de passer par votre portail client en ligne.",
    faq4_q:"Où sont situées vos zones d'extraction ?",faq4_a:"Notre principal site d'extraction et de lavage se trouve à Songon Binbresso, Abidjan.",
    faq5_q:"Proposez-vous des tarifs dégressifs ?",faq5_a:"Absolument. Pour les commandes dépassant 1000 tonnes, nous appliquons une remise de gros volume négociable avec nos chargés d'affaires.",
    career_tagline:"Recrutement · Équipe",career_title1:"REJOIGNEZ",career_title2:"L'ÉQUIPE",
    career_sub:"Nous recrutons des talents motivés pour renforcer nos opérations. Postulez directement en ligne.",
    back_to_about:"Retour à Propos",back_to_careers:"Retour Carrières",
    job_full:"Temps plein",missions:"MISSIONS",profile:"PROFIL REQUIS",btn_apply:"POSTULER",btn_view_job:"VOIR LE POSTE",
    job1_title:"CHAUFFEUR POIDS LOURDS (H/F)",job1_req:"Permis C/E requis · Expérience 5 ans minimum · Zone Abidjan",job1_m1:"Transport de sable et granulats sur sites",job1_m2:"Entretien courant du véhicule",job1_m3:"Respect des consignes de sécurité",job1_p1:"Permis poids lourds C / CE obligatoire",job1_p2:"Minimum 5 ans d'expérience",job1_p3:"Connaissance réseau Abidjan",job1_p4:"Certificat de travail obligatoire",
    job2_title:"INGÉNIEUR QUALITÉ MINES",job2_req:"Bac+5 Géologie/Mines · LBTP certifié",job2_m1:"Contrôle qualité granulométrique",job2_m2:"Fiches de conformité LBTP",job2_m3:"Tests de résistance béton",job2_p1:"Bac+5 Géologie ou Mines",job2_p2:"Normes NF P 18-545",job2_p3:"Expérience laboratoire",job2_p4:"Certificat de travail obligatoire",
    job3_title:"CONDUCTEUR D'ENGINS (PELLE/CHARGEUSE)",job3_req:"CACES requis · Travail en équipe · Site Songon",job3_m1:"Conduite de pelles et chargeuses",job3_m2:"Chargement des camions-bennes",job3_m3:"Entretien premier niveau",job3_p1:"CACES R482 catégorie B1/C1",job3_p2:"3 ans expérience minimum",job3_p3:"Disponibilité immédiate",job3_p4:"Certificat de travail obligatoire",
    contact_tagline:"Nous Contacter · Devis Rapide",contact_title1:"PARLONS DE",contact_title2:"VOTRE PROJET",
    contact_address_label:"Siège Social",contact_address:"Songon Binbresso, Abidjan, Côte d'Ivoire",contact_phone_label:"Téléphone",contact_wa:"Ouvrir WhatsApp →",
    form_name:"Nom complet *",form_email:"Email *",form_phone:"Téléphone",form_company:"Société",form_product:"Produit souhaité",form_select:"Sélectionner un produit",form_other:"Autre / Plusieurs",form_message:"Votre besoin *",form_consent:"J'accepte la politique de confidentialité de CARRIÈRE KACOU.",form_send:"ENVOYER LE MESSAGE",form_success_title:"MESSAGE ENVOYÉ !",form_success_msg:"Votre message a bien été reçu. Réponse sous 24h.",form_new:"Nouveau message",
    portal_tagline:"Espace Client",portal_title:"PORTAIL CLIENT",portal_password:"Mot de passe",portal_login:"SE CONNECTER",
    step1:"Informations",step2:"Motivation",next:"SUIVANT",
    app_firstname:"Prénom *",app_lastname:"Nom *",app_city:"Ville *",app_exp:"Expérience *",app_motivation:"Pourquoi CARRIÈRE KACOU ? *",app_skills:"Compétences clés",app_avail:"Disponibilité",avail_now:"Immédiate",avail_1m:"Dans 1 mois",avail_3m:"Dans 3 mois",app_consent:"J'accepte que CARRIÈRE KACOU conserve mes données (12 mois).",app_send:"ENVOYER MA CANDIDATURE",app_success_title:"DOSSIER PRÊT À ENVOYER !",app_success_msg:"Votre candidature est prête. Cliquez sur le bouton ci-dessous pour l'envoyer directement à notre équipe via WhatsApp.",close:"FERMER",
    footer_desc:"Leader en extraction de granulats et sables certifiés en Afrique de l'Ouest.",footer_nav:"Navigation",footer_products:"Produits",footer_contact:"Contact",footer_copy:"© 2026 CARRIÈRE KACOU. Tous droits réservés.",
    notif_added:"✓ Ajouté au panier",notif_quote:"✓ Demande de devis envoyée !",notif_lang:"🌍 Langue changée",alt_mine:"Mine",alt_sand:"Sable",alt_site:"Chantier",alt_construction:"Construction",alt_lagoon:"Sable lagunaire",alt_gravel:"Gravier concassé",alt_backfill:"Sable de remblai",marq_gravel:"GRAVIER CONCASSÉ",marq_city:"ABIDJAN · CÔTE D'IVOIRE",bio_sarah_name:"Ikpekaogu Simon",search_title:"RÉSULTATS DE RECHERCHE",vid_title1:"DÉCOUVREZ NOS",vid_title2:"OPÉRATIONS",vid_desc:"De l'extraction lagunaire à la livraison sur chantier — voyez CARRIÈRE KACOU en action.",
    vid_tagline:"Nos Opérations · Terrain",
    vid_caption:"Extraction &amp; Livraison · Abidjan",
    badge_iso:"ISO Certifié",badge_lbtp:"Testé LBTP",
    badge_delivery:"Livraison 24h/24",badge_eco:"Extraction Durable",
    footer_city:"Abidjan · Côte d'Ivoire · Afrique de l'Ouest",
    app_select:"Sélectionner",
    btn_quote:"DEMANDER UN DEVIS",
    contact_tagline2:"Nous Contacter · Disponibles 24/7",
    contact_title3:"CONTACTEZ",contact_title4:"NOTRE ÉQUIPE",
    wa_sub:"Réponse rapide · 24h/24",
    btn_write:"ÉCRIRE →",btn_send_arrow:"ÉCRIRE →",
    qm_title:"Devis Rapide",qm_channel:"Choisissez votre canal d'envoi",
    qm_qty_label:"Quantité souhaitée *",qm_city_label:"Localisation / Commune *",
    qm_name_label:"Nom de la société / individuel",qm_phone_label:"Téléphone",
    qm_note:"Aucun compte requis · Réponse en moins de 24h",
    contact_address_short:"Songon Binbresso, Abidjan, CI"
  },
  en: {
    loading:"Loading...",
    nav_home:"Home",nav_about:"About",nav_products:"Catalogue",nav_careers:"Careers",nav_contact:"Contact",nav_portal:"CLIENT PORTAL",
    hero_tagline:"Quality Sand Supplier · Abidjan · Côte d'Ivoire",
    hero_title1:"NUMBER ONE",hero_title2:"LAGOON SAND",
    hero_sub:"Certified lagoon extraction and premium aggregates for major infrastructure projects across West Africa.",
    hero_cta1:"View Catalogue",hero_cta2:"Quick Quote",scroll:"Scroll",
    about_tagline:"Number One in Lagoon Sand · Since 2016",about_title1:"MORE THAN A",about_title2:"QUARRY",about_title3:"A MISSION",
    about_p1:"Carrière Kacou has been operating since 2016 in the extraction and sale of lagoon sand. Our expertise focuses on supplying washed lagoon sand and crushed aggregates meeting the strictest construction standards.",
    about_p2:"We have our own logistics fleet and integrated laboratories to guarantee 0% salt content and perfect granulometry for your reinforced concrete projects.",
    stat1:"YEARS OF EXPERIENCE",stat2:"QUALITY CERTIFICATION",stat3:"PROJECTS COMPLETED",stat4:"TRUCKS IN FLEET",
    cnt1:"Tons / Day",cnt2:"% Satisfied Clients",cnt3:"Years of Experience",cnt4:"Employees",
    team_tagline:"Governance · Leadership",team_title1:"GENERAL",team_title2:"MANAGEMENT",
    bio_jean_role:"Founder &amp; Chairwoman &amp; CEO",bio_jean_short:"Mining sector visionary with 17 years of expertise in West Africa.",
    bio_jean_long:"Kacou Marie-Ange Barbara is the founder and Chairwoman & CEO of CARRIÈRE KACOU. A visionary in the mining sector, she brings 17 years of expertise in the extractive industry in West Africa.",
    bio_sarah_role:"Chief Operations Officer",bio_sarah_short:"Expert in logistics optimization and extraction site management. Manages all logistics and production operations at Carrière Kacou.",
    bio_sarah_long:"Ikpekaogu Simon is Chief Operations Officer at CARRIÈRE KACOU. An expert in logistics optimization and extraction site management, he manages all of the company's logistics and production operations.",
    bio_marc_role:"Technical Director",bio_marc_short:"Oversees dredging operations, plans works and defines extraction methods. Controls the quality of the extracted sand.",
    bio_marc_long:"Temple Chibuzo is Technical Director at CARRIÈRE KACOU. He oversees dredging operations, plans works and defines extraction methods. He also controls the quality of the extracted sand.",
    click_bio:"VIEW BIO →",back:"Back",
    divider_tagline:"Our Commitment",divider_title:"CERTIFIED QUALITY,",divider_title2:"GUARANTEED DELIVERY",divider_cta:"Request a Quote",
    prod_tagline:"Certified Resources · LBTP Standards",prod_title1:"TECHNICAL",prod_title2:"CATALOGUE",
    badge_certified:"LBTP CERTIFIED",badge_bulk:"BULK AVAILABLE",badge_new:"New",badge_lab:"Laboratory",badge_cdd:"12-month FTC",
    btn_spec:"DATA SHEET",btn_order:"ORDER",
    p1_name:"LAGOON SAND 0/2",p1_desc:"Washed dredge sand for coatings and fine mortars.",
    p2_name:"CRUSHED GRAVEL 5/15",p2_desc:"High-strength aggregate for slabs and structures.",
    p3_name:"BACKFILL SAND",p3_desc:"Raw sand for ground stabilization.",
    p4_name:"CRUSHED GRAVEL 0/5",p4_desc:"Fine crushed aggregate for sub-bases, compacted platforms and block making.",
    p5_name:"CRUSHED GRAVEL 5/25",p5_desc:"Crushed aggregate for concrete, slabs, foundations and roadworks.",
    spec_use_base:"Sub-base & Platform",spec_use_road:"Concrete & Roadworks",
    spec_density:"Density",spec_salt:"Salt Content",spec_color:"Color",spec_color1:"Light Ochre",
    spec_hard:"Hardness",spec_use:"Use",spec_concrete:"Reinforced Concrete",spec_origin:"Origin",spec_vridi:"Songon Binbresso Quarry",spec_qty:"Quantity",spec_qty_gravier:"5 to 60 tonnes",
    spec_cap:"Capacity",spec_unlimited:"Unlimited",spec_delivery:"Delivery",spec_truck:"Bulk / Truck",spec_price:"Price",spec_quote:"On Quote",
    dl_btn:"DOWNLOAD TECHNICAL DATA SHEET",
    faq_tagline:"Expertise · Know-How",faq_title1:"FREQUENTLY",faq_title2:"ASKED QUESTIONS",
    faq1_q:"What standards do your sands meet?",faq1_a:"All our sands comply with NF P 18-545. They undergo weekly granulometric and chemical tests at LBTP to guarantee optimal quality for your construction projects.",
    faq2_q:"How does delivery work?",faq2_a:"We operate a fleet of 50 dump trucks ranging from 25 to 40 tonnes. Delivery runs 24/7 to avoid any site interruption.",
    faq3_q:"Can I order by phone?",faq3_a:"Yes, our sales team is available Monday through Saturday. For precise tracking, we also recommend using your online client portal.",
    faq4_q:"Where are your extraction zones?",faq4_a:"Our main extraction and washing site is located in Songon Binbresso, Abidjan.",
    faq5_q:"Do you offer volume discounts?",faq5_a:"Absolutely. For orders exceeding 1,000 tonnes, we offer negotiable bulk discounts through our account managers.",
    career_tagline:"Recruitment · Team",career_title1:"JOIN",career_title2:"THE TEAM",
    career_sub:"We recruit motivated talent to strengthen our operations. Apply directly online — our HR team reviews every application carefully.",
    back_to_about:"Back to About",back_to_careers:"Back to Careers",
    job_full:"Full time",missions:"RESPONSIBILITIES",profile:"REQUIRED PROFILE",btn_apply:"APPLY",btn_view_job:"VIEW POSITION",
    job1_title:"HEAVY-DUTY TRUCK DRIVER (M/F)",job1_req:"C/E license required · 5 years min experience · Abidjan area",job1_m1:"Transport sand and aggregates to sites",job1_m2:"Vehicle routine maintenance",job1_m3:"Safety and delivery compliance",job1_p1:"Heavy vehicle license C / CE required",job1_p2:"Minimum 5 years trucking experience",job1_p3:"Knowledge of Abidjan road network",job1_p4:"Valid work certificate required",
    job2_title:"MINING QUALITY ENGINEER",job2_req:"Master's Geology/Mining · LBTP certified",job2_m1:"Weekly granulometric quality control",job2_m2:"LBTP compliance reports",job2_m3:"Concrete resistance testing",job2_p1:"Master's in Geology or Mining",job2_p2:"NF P 18-545 standard expertise",job2_p3:"Laboratory experience",job2_p4:"Valid work certificate required",
    job3_title:"EQUIPMENT OPERATOR (EXCAVATOR/LOADER)",job3_req:"CACES required · Teamwork · Songon site",job3_m1:"Operating excavators and loaders",job3_m2:"Loading dump trucks",job3_m3:"First-level maintenance",job3_p1:"CACES R482 category B1/C1",job3_p2:"3 years minimum experience",job3_p3:"Immediate availability preferred",job3_p4:"Valid work certificate required",
    contact_tagline:"Contact Us · Quick Quote",contact_title1:"LET'S DISCUSS",contact_title2:"YOUR PROJECT",
    contact_address_label:"Head Office",contact_address:"Songon Binbresso, Abidjan, Côte d'Ivoire",contact_phone_label:"Phone",contact_wa:"Open WhatsApp →",
    form_name:"Full name *",form_email:"Professional email *",form_phone:"Phone",form_company:"Company",form_product:"Desired product",form_select:"Select a product",form_other:"Other / Multiple",form_message:"Your need *",form_consent:"I accept CARRIÈRE KACOU's privacy policy.",form_send:"SEND MESSAGE",form_success_title:"MESSAGE SENT!",form_success_msg:"Your message has been received. We'll reply within 24 hours.",form_new:"New message",
    portal_tagline:"Client Area",portal_title:"CLIENT PORTAL",portal_password:"Password",portal_login:"LOG IN",
    step1:"Information",step2:"Motivation",next:"NEXT",
    app_firstname:"First name *",app_lastname:"Last name *",app_city:"City *",app_exp:"Experience *",app_motivation:"Why CARRIÈRE KACOU? *",app_skills:"Key skills",app_avail:"Availability",avail_now:"Immediate",avail_1m:"In 1 month",avail_3m:"In 3 months",app_consent:"I consent to CARRIÈRE KACOU retaining my data (12 months).",app_send:"SUBMIT APPLICATION",app_success_title:"APPLICATION READY TO SEND!",app_success_msg:"Your application is ready. Click the button below to send it directly to our team via WhatsApp.",close:"CLOSE",
    footer_desc:"Leader in certified aggregate and sand extraction in West Africa.",footer_nav:"Navigation",footer_products:"Products",footer_contact:"Contact",footer_copy:"© 2026 CARRIÈRE KACOU. All rights reserved.",
    notif_added:"✓ Added to cart",notif_quote:"✓ Quote request sent!",notif_lang:"🌍 Language changed",alt_mine:"Mine",alt_sand:"Sand",alt_site:"Construction Site",alt_construction:"Construction",alt_lagoon:"Lagoon Sand",alt_gravel:"Crushed Gravel",alt_backfill:"Backfill Sand",marq_gravel:"CRUSHED GRAVEL",marq_city:"ABIDJAN · CÔTE D'IVOIRE",bio_sarah_name:"Ikpekaogu Simon",search_title:"SEARCH RESULTS",vid_title1:"DISCOVER OUR",vid_title2:"OPERATIONS",vid_desc:"From lagoon extraction to on-site delivery — see CARRIÈRE KACOU in action.",
    vid_tagline:"Our Operations · Field",
    vid_caption:"Extraction &amp; Delivery · Abidjan",
    badge_iso:"ISO Certified",badge_lbtp:"LBTP Tested",
    badge_delivery:"Delivery 24/7",badge_eco:"Sustainable Extraction",
    footer_city:"Abidjan · Côte d'Ivoire · West Africa",
    app_select:"Select",
    btn_quote:"REQUEST A QUOTE",
    contact_tagline2:"Contact Us · Available 24/7",
    contact_title3:"CONTACT",contact_title4:"OUR TEAM",
    wa_sub:"Fast response · 24/7",
    btn_write:"WRITE →",btn_send_arrow:"WRITE →",
    qm_title:"Quick Quote",qm_channel:"Choose your sending channel",
    qm_qty_label:"Desired quantity *",qm_city_label:"Location / District *",
    qm_name_label:"Company / Individual Name",qm_phone_label:"Phone",
    qm_note:"No account required · Reply within 24h",
    contact_address_short:"Songon Binbresso, Abidjan, CI"
  },
  de: {
    loading:"Laden...",
    nav_home:"Startseite",nav_about:"Über uns",nav_products:"Katalog",nav_careers:"Karriere",nav_contact:"Kontakt",nav_portal:"KUNDENPORTAL",
    hero_tagline:"Qualitäts-Sandlieferant · Abidjan · Côte d'Ivoire",
    hero_title1:"NUMMER EINS",hero_title2:"LAGUNENSAND",
    hero_sub:"Zertifizierte Lagunengewinnung und hochwertige Zuschlagstoffe für große Infrastrukturprojekte in Westafrika.",
    hero_cta1:"Katalog ansehen",hero_cta2:"Schnellangebot",scroll:"Scrollen",
    about_tagline:"Nummer Eins im Lagunensand · Seit 2016",about_title1:"MEHR ALS EIN",about_title2:"STEINBRUCH",about_title3:"EINE MISSION",
    about_p1:"Carrière Kacou ist seit 2016 im Bereich der Gewinnung und Vermarktung von Lagunensand tätig. Unser Schwerpunkt liegt auf der Lieferung von gewaschenem Lagunen-Sand und Brechkies nach den strengsten Bauvorschriften.",
    about_p2:"Wir verfügen über eine eigene Logistikflotte und integrierte Labors, die 0% Salzgehalt und perfekte Körnung für Ihren Stahlbeton gewährleisten.",
    stat1:"JAHRE ERFAHRUNG",stat2:"QUALITÄTSZERTIFIZIERUNG",stat3:"ABGESCHLOSSENE PROJEKTE",stat4:"FAHRZEUGE IN FLOTTE",
    cnt1:"Tonnen / Tag",cnt2:"% Zufriedene Kunden",cnt3:"Jahre Erfahrung",cnt4:"Mitarbeiter",
    team_tagline:"Unternehmensführung · Leadership",team_title1:"ALLGEMEINE",team_title2:"DIREKTION",
    bio_jean_role:"Gründerin &amp; Vorstandsvorsitzende",bio_jean_short:"Visionärin des Bergbausektors mit 17 Jahren Expertise in Westafrika.",
    bio_jean_long:"Kacou Marie-Ange Barbara ist Gründerin und Vorstandsvorsitzende von CARRIÈRE KACOU. Als Visionärin des Bergbausektors bringt sie 17 Jahre Expertise in der Bergbauindustrie in Westafrika mit.",
    bio_sarah_role:"Betriebsdirektor",bio_sarah_short:"Experte für Logistikoptimierung und Standortmanagement. Leitet alle Logistik- und Produktionsvorgänge von Carrière Kacou.",
    bio_sarah_long:"Ikpekaogu Simon ist Betriebsdirektor von CARRIÈRE KACOU. Als Experte für Logistikoptimierung und Standortmanagement leitet er alle Logistik- und Produktionsvorgänge des Unternehmens.",
    bio_marc_role:"Technischer Direktor",bio_marc_short:"Überwacht die Baggerarbeiten, plant die Arbeiten und legt die Abbaumethoden fest. Kontrolliert die Qualität des geförderten Sandes.",
    bio_marc_long:"Temple Chibuzo ist Technischer Direktor von CARRIÈRE KACOU. Er überwacht die Baggerarbeiten, plant die Arbeiten und legt die Abbaumethoden fest. Zudem kontrolliert er die Qualität des geförderten Sandes.",
    click_bio:"BIO ANSEHEN →",back:"Zurück",
    divider_tagline:"Unser Engagement",divider_title:"ZERTIFIZIERTE QUALITÄT,",divider_title2:"GARANTIERTE LIEFERUNG",divider_cta:"Angebot anfordern",
    prod_tagline:"Zertifizierte Ressourcen · LBTP-Normen",prod_title1:"TECHNISCHER",prod_title2:"KATALOG",
    badge_certified:"LBTP ZERTIFIZIERT",badge_bulk:"SCHÜTTGUT VERFÜGBAR",badge_new:"Neu",badge_lab:"Labor",badge_cdd:"Befristet 12 Mon.",
    btn_spec:"DATENBLATT",btn_order:"BESTELLEN",
    p1_name:"LAGUNEN-SAND 0/2",p1_desc:"Gewaschener Baggersand für Putze und Feinmörtel.",
    p2_name:"GEBROCHENER KIES 5/15",p2_desc:"Hochfester Zuschlag für Platten und Strukturen.",
    p3_name:"VERFÜLLSAND",p3_desc:"Roher Sand für Bodenstabilisierung.",
    p4_name:"GEBROCHENER KIES 0/5",p4_desc:"Feiner gebrochener Zuschlag für Tragschichten, verdichtete Plattformen und Blockherstellung.",
    p5_name:"GEBROCHENER KIES 5/25",p5_desc:"Gebrochener Zuschlag für Beton, Platten, Fundamente und Straßenbau.",
    spec_use_base:"Tragschicht & Plattform",spec_use_road:"Beton & Straßenbau",
    spec_density:"Dichte",spec_salt:"Salzgehalt",spec_color:"Farbe",spec_color1:"Hellockra",
    spec_hard:"Härte",spec_use:"Verwendung",spec_concrete:"Stahlbeton",spec_origin:"Herkunft",spec_vridi:"Steinbruch Songon Binbresso",spec_qty:"Menge",spec_qty_gravier:"5 bis 60 Tonnen",
    spec_cap:"Kapazität",spec_unlimited:"Unbegrenzt",spec_delivery:"Lieferung",spec_truck:"Schüttgut / LKW",spec_price:"Preis",spec_quote:"Auf Anfrage",
    dl_btn:"TECHNISCHES DATENBLATT HERUNTERLADEN",
    faq_tagline:"Fachwissen · Expertise",faq_title1:"HÄUFIG GESTELLTE",faq_title2:"FRAGEN",
    faq1_q:"Welche Normen erfüllt Ihr Sand?",faq1_a:"Alle unsere Sande entsprechen der Norm NF P 18-545 und werden wöchentlichen Körnung- und Chemietests im LBTP unterzogen.",
    faq2_q:"Wie funktioniert die Lieferung?",faq2_a:"Wir betreiben eine Flotte von 50 Kipplastern zwischen 25 und 40 Tonnen. Lieferung 24h/24, 7j/7.",
    faq3_q:"Kann ich telefonisch bestellen?",faq3_a:"Ja, unser Vertrieb ist montags bis samstags erreichbar. Für genaues Tracking empfehlen wir Ihr Online-Kundenportal.",
    faq4_q:"Wo befinden sich Ihre Abbaustätten?",faq4_a:"Unser Hauptstandort für Abbau und Aufbereitung befindet sich in Songon Binbresso, Abidjan.",
    faq5_q:"Bieten Sie Mengenrabatte an?",faq5_a:"Absolut. Bei Bestellungen über 1.000 Tonnen gewähren wir verhandelbare Großmengenrabatte.",
    career_tagline:"Rekrutierung · Team",career_title1:"WERDEN SIE TEIL",career_title2:"DES TEAMS",
    career_sub:"Wir suchen motivierte Talente zur Stärkung unserer Betriebe. Bewerben Sie sich direkt online.",
    back_to_about:"Zurück zu Über uns",back_to_careers:"Zurück zu Karriere",
    job_full:"Vollzeit",missions:"AUFGABEN",profile:"ANFORDERUNGSPROFIL",btn_apply:"BEWERBEN",btn_view_job:"STELLE ANSEHEN",
    job1_title:"SCHWERLASTFAHRER (M/W)",job1_req:"C/E-Führerschein · Mindest 5 Jahre Erfahrung · Raum Abidjan",job1_m1:"Transport von Sand und Zuschlagstoffen",job1_m2:"Fahrzeugwartung",job1_m3:"Sicherheitsvorschriften einhalten",job1_p1:"Führerschein C / CE Pflicht",job1_p2:"Mindestens 5 Jahre Erfahrung",job1_p3:"Kenntnisse Abidjan Straßennetz",job1_p4:"Gültiges Arbeitszertifikat erforderlich",
    job2_title:"QUALITÄTSINGENIEUR BERGBAU",job2_req:"Master Geologie/Bergbau · LBTP zertifiziert",job2_m1:"Wöchentliche Qualitätskontrolle",job2_m2:"LBTP-Konformitätsberichte",job2_m3:"Betonfestigkeitstests",job2_p1:"Master in Geologie oder Bergbau",job2_p2:"NF P 18-545 Normen",job2_p3:"Laborerfahrung",job2_p4:"Gültiges Arbeitszertifikat erforderlich",
    job3_title:"GERÄTEFÜHRER (BAGGER/LADER)",job3_req:"CACES erforderlich · Teamarbeit · Songon",job3_m1:"Führen von Baggern und Ladern",job3_m2:"Beladen der Kipplaster",job3_m3:"Erstlevel-Wartung",job3_p1:"CACES R482 Kategorie B1/C1",job3_p2:"3 Jahre Mindesterfahrung",job3_p3:"Sofortige Verfügbarkeit",job3_p4:"Gültiges Arbeitszertifikat erforderlich",
    contact_tagline:"Kontakt · Schnellangebot",contact_title1:"LASSEN SIE UNS ÜBER",contact_title2:"IHR PROJEKT SPRECHEN",
    contact_address_label:"Hauptsitz",contact_address:"Songon Binbresso, Abidjan, Côte d'Ivoire",contact_phone_label:"Telefon",contact_wa:"WhatsApp öffnen →",
    form_name:"Vollständiger Name *",form_email:"Geschäftliche E-Mail *",form_phone:"Telefon",form_company:"Unternehmen",form_product:"Gewünschtes Produkt",form_select:"Produkt auswählen",form_other:"Andere / Mehrere",form_message:"Ihr Bedarf *",form_consent:"Ich akzeptiere die Datenschutzrichtlinie von CARRIÈRE KACOU.",form_send:"NACHRICHT SENDEN",form_success_title:"NACHRICHT GESENDET!",form_success_msg:"Ihre Nachricht wurde empfangen. Wir antworten innerhalb von 24 Stunden.",form_new:"Neue Nachricht",
    portal_tagline:"Kundenbereich",portal_title:"KUNDENPORTAL",portal_password:"Passwort",portal_login:"ANMELDEN",
    step1:"Informationen",step2:"Motivation",next:"WEITER",
    app_firstname:"Vorname *",app_lastname:"Nachname *",app_city:"Stadt *",app_exp:"Erfahrung *",app_motivation:"Warum CARRIÈRE KACOU? *",app_skills:"Schlüsselkompetenzen",app_avail:"Verfügbarkeit",avail_now:"Sofort",avail_1m:"In 1 Monat",avail_3m:"In 3 Monaten",app_consent:"Ich stimme der Datenspeicherung durch CARRIÈRE KACOU zu (12 Monate).",app_send:"BEWERBUNG ABSENDEN",app_success_title:"BEWERBUNG BEREIT ZUM SENDEN!",app_success_msg:"Ihre Bewerbung ist bereit. Klicken Sie auf die Schaltfläche unten, um sie direkt über WhatsApp an unser Team zu senden.",close:"SCHLIESSEN",
    footer_desc:"Marktführer bei zertifizierter Zuschlagstoff- und Sandgewinnung in Westafrika.",footer_nav:"Navigation",footer_products:"Produkte",footer_contact:"Kontakt",footer_copy:"© 2026 CARRIÈRE KACOU. Alle Rechte vorbehalten.",
    notif_added:"✓ Zum Warenkorb hinzugefügt",notif_quote:"✓ Angebotsanfrage gesendet!",notif_lang:"🌍 Sprache geändert",alt_mine:"Bergwerk",alt_sand:"Sand",alt_site:"Baustelle",alt_construction:"Bau",alt_lagoon:"Lagunen-Sand",alt_gravel:"Brechkies",alt_backfill:"Verfüllsand",marq_gravel:"BRECHKIES",marq_city:"ABIDJAN · CÔTE D'IVOIRE",bio_sarah_name:"Ikpekaogu Simon",search_title:"SUCHERGEBNISSE",vid_title1:"ENTDECKEN SIE UNSERE",vid_title2:"OPERATIONEN",vid_desc:"Von der Lagunenförderung bis zur Baustellen-lieferung — erleben Sie CARRIÈRE KACOU in Aktion.",
    vid_tagline:"Unsere Operationen · Vor Ort",
    vid_caption:"Förderung &amp; Lieferung · Abidjan",
    badge_iso:"ISO Zertifiziert",badge_lbtp:"LBTP Getestet",
    badge_delivery:"Lieferung 24/7",badge_eco:"Nachhaltige Förderung",
    footer_city:"Abidjan · Côte d'Ivoire · Westafrika",
    app_select:"Auswählen",
    btn_quote:"ANGEBOT ANFORDERN",
    contact_tagline2:"Kontakt · Verfügbar 24/7",
    contact_title3:"KONTAKTIEREN SIE",contact_title4:"UNSER TEAM",
    wa_sub:"Schnelle Antwort · 24/7",
    btn_write:"SCHREIBEN →",btn_send_arrow:"SCHREIBEN →",
    qm_title:"Schnellangebot",qm_channel:"Kanal wählen",
    qm_qty_label:"Gewünschte Menge *",qm_city_label:"Standort / Gemeinde *",
    qm_name_label:"Firmenname / Name",qm_phone_label:"Telefon",
    qm_note:"Kein Konto erforderlich · Antwort in 24h",
    contact_address_short:"Songon Binbresso, Abidjan, CI"
  }
};

let currentLang = 'fr';

function setLang(lang) {
    if (!TRANS[lang]) return;
    currentLang = lang;

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(b => {
        b.classList.toggle('active', b.textContent.trim().toLowerCase() === lang);
    });

    // Translate all [data-i18n] elements robustly
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const val = TRANS[lang][key];
        if (val === undefined) return;

        // Simple elements (no child elements): directly set text
        if (el.children.length === 0) {
            el.textContent = val;
            return;
        }

        // Elements with child elements (buttons with icons, etc.)
        // Update only existing text nodes; insert one if none found
        let updated = false;
        el.childNodes.forEach(node => {
            if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
                node.textContent = ' ' + val + ' ';
                updated = true;
            }
        });
        if (!updated) {
            const tn = document.createTextNode(val + ' ');
            el.insertBefore(tn, el.firstChild);
        }
    });

    // Update placeholders
    const phMap = {
        'cf-name': lang === 'fr' ? 'Jean-Marc Koffi' : lang === 'en' ? 'John Doe' : 'Max Müller',
        'cf-email': 'votre@email.com',
        'cf-message': lang === 'fr' ? 'Décrivez votre projet, quantité, délai...' : lang === 'en' ? 'Describe your project, quantity, timeline...' : 'Beschreiben Sie Ihr Projekt, Menge, Zeitplan...'
    };
    Object.entries(phMap).forEach(([id, ph]) => {
        const el = document.getElementById(id);
        if (el) el.placeholder = ph;
    });

    // Re-render hero title lines (animated spans inside .line divs)
    const heroLines = document.querySelectorAll('.hero-title .line span');
    if (heroLines.length >= 2) {
        heroLines[0].textContent = TRANS[lang].hero_title1 || '';
        heroLines[1].textContent = TRANS[lang].hero_title2 || '';
    }

    // Update modal devis rapide placeholders
    const qmQty = document.getElementById('qm-qty');
    const qmCity = document.getElementById('qm-city');
    const qmName = document.getElementById('qm-name');
    const qmPhone = document.getElementById('qm-phone');
    if (qmQty) qmQty.placeholder = lang === 'fr' ? 'Ex : 50 tonnes, 3 camions…' : lang === 'en' ? 'E.g. 50 tonnes, 3 trucks…' : 'Z.B. 50 Tonnen, 3 LKW…';
    if (qmCity) qmCity.placeholder = lang === 'fr' ? 'Ex : Cocody, Yopougon, Songon…' : lang === 'en' ? 'E.g. Cocody, Yopougon…' : 'Z.B. Cocody, Yopougon…';
    if (qmName) qmName.placeholder = lang === 'fr' ? 'Ex : SARL Koffi & Fils ou Jean Koffi' : lang === 'en' ? 'E.g. Koffi & Sons Ltd or John Koffi' : 'Z.B. Koffi & Söhne GmbH oder Max Koffi';
    if (qmPhone) qmPhone.placeholder = 'Ex : 0701234567';

    // Update search input placeholder
    const si = document.getElementById('searchInput');
    if (si) si.placeholder = lang === 'fr' ? 'Rechercher...' : lang === 'en' ? 'Search...' : 'Suchen...';
    const msi = document.getElementById('mobileSearchInput');
    if (msi) msi.placeholder = lang === 'fr' ? 'Rechercher...' : lang === 'en' ? 'Search...' : 'Suchen...';

    // Marquee items with nested <span> — need innerHTML update
    document.querySelectorAll('[data-i18n="marq_gravel"]').forEach(el => {
        el.innerHTML = (TRANS[lang].marq_gravel || 'GRAVIER CONCASSÉ') + ' <span>◆</span>';
    });
    document.querySelectorAll('[data-i18n="marq_city"]').forEach(el => {
        el.innerHTML = (TRANS[lang].marq_city || "ABIDJAN · CÔTE D'IVOIRE") + ' <span>◆</span>';
    });

    // Translate image alt attributes
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        const key = el.getAttribute('data-i18n-alt');
        if (TRANS[lang][key]) el.alt = TRANS[lang][key];
    });

    // Update html lang attribute
    document.documentElement.lang = lang;
    showNotif(TRANS[lang].notif_lang + ' : ' + lang.toUpperCase());
}

function t(key) {
    return TRANS[currentLang][key] || TRANS['fr'][key] || key;
}




// ===============================================================
// PARTICLES CANVAS
// ===============================================================
(function(){
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return; // Cette page n'a pas de hero avec particules (ex: pages autres que l'accueil)
    const ctx = canvas.getContext('2d');
    let particles = [];
    function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resizeCanvas(); window.addEventListener('resize', resizeCanvas);
    for (let i = 0; i < 60; i++) particles.push({ x: Math.random()*window.innerWidth, y: Math.random()*window.innerHeight, r: Math.random()*2+0.5, vx: (Math.random()-0.5)*0.4, vy: (Math.random()-0.5)*0.4, o: Math.random()*0.5+0.1 });
    function animParticles() {
        ctx.clearRect(0,0,canvas.width,canvas.height);
        particles.forEach(p => {
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
            ctx.fillStyle = `rgba(37,211,102,${p.o})`; ctx.fill();
        });
        requestAnimationFrame(animParticles);
    }
    animParticles();
})();

// ===============================================================
// CURSEUR PERSONNALISÉ
// ===============================================================
(function(){
    const cur = document.getElementById('spCursor');
    const ring = document.getElementById('spCursorRing');
    if(!cur || !ring) return;
    let mx=0, my=0, rx=0, ry=0;
    document.addEventListener('mousemove', function(e){
        mx = e.clientX; my = e.clientY;
        cur.style.left = mx+'px'; cur.style.top = my+'px';
    });
    (function animRing(){
        rx += (mx - rx) * 0.14;
        ry += (my - ry) * 0.14;
        ring.style.left = rx+'px'; ring.style.top = ry+'px';
        requestAnimationFrame(animRing);
    })();
    document.querySelectorAll('a,button,.prod-card,.service-card,.about-img-box').forEach(function(el){
        el.addEventListener('mouseenter', function(){ cur.classList.add('active'); ring.classList.add('active'); });
        el.addEventListener('mouseleave', function(){ cur.classList.remove('active'); ring.classList.remove('active'); });
    });
    document.body.addEventListener('mouseleave', function(){ cur.style.opacity='0'; ring.style.opacity='0'; });
    document.body.addEventListener('mouseenter', function(){ cur.style.opacity=''; ring.style.opacity=''; });
})();

// ===============================================================
// SCROLL - back to top only
// ===============================================================
window.addEventListener('scroll', () => {
    document.getElementById('back-top').classList.toggle('visible', window.scrollY > 400);
});

// ===============================================================
// COUNTERS
// ===============================================================
function animateCounters() {
    document.querySelectorAll('.counter-anim').forEach(el => {
        const target = parseInt(el.getAttribute('data-target'));
        let current = 0;
        const step = target / 60;
        const iv = setInterval(() => {
            current = Math.min(current + step, target);
            el.textContent = Math.floor(current) + (el.classList.contains('counter-num') ? (target >= 100 ? '+' : '%') : '+');
            if (current >= target) clearInterval(iv);
        }, 25);
    });
}
let countersAnimated = false;
const counterObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting && !countersAnimated) { countersAnimated = true; animateCounters(); }});
}, { threshold: 0.3 });
const counterSection = document.querySelector('.counters-grid');
if (counterSection) counterObs.observe(counterSection);

// ===============================================================
// SCROLL REVEAL
// ===============================================================
const revObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale').forEach(el => revObs.observe(el));



// ===============================================================
// SEARCH — Full site search with results overlay
// ===============================================================
const SEARCH_INDEX = [
    // Products
    { tag:'PRODUIT', title:'SABLE LAGUNAIRE 0/2', desc:'Sable de dragage lavé pour enduits et mortiers fins. Densité 1.6 T/m³, taux de sel 0.01%, couleur ocre clair. Certifié LBTP.', anchor:'#produits', keywords:'sable lagunaire 0/2 enduit mortier béton' },
    { tag:'PRODUIT', title:'GRAVIER CONCASSÉ 5/15', desc:'Granulat haute résistance pour dalles et structures en béton armé. Dureté Mohs 7. Disponible de 5 à 60 tonnes. Origine carrière Songon Binbresso.', anchor:'#produits', keywords:'gravier concassé granulat béton armé structure dalle' },
    { tag:'PRODUIT', title:'GRAVIER CONCASSÉ 0/5', desc:'Granulat fin concassé pour sous-couches, plateformes compactées et fabrication de blocs. Disponible de 5 à 60 tonnes. Origine carrière Songon Binbresso.', anchor:'#produits', keywords:'gravier concassé 0/5 granulat fin sous-couche plateforme bloc' },
    { tag:'PRODUIT', title:'GRAVIER CONCASSÉ 5/25', desc:'Granulat concassé pour béton, dalles, fondations et voirie. Disponible de 5 à 60 tonnes. Origine carrière Songon Binbresso.', anchor:'#produits', keywords:'gravier concassé 5/25 granulat béton dalle fondation voirie' },
    { tag:'PRODUIT', title:'SABLE DE REMBLAI', desc:'Sable brut pour stabilisation de terrains. Capacité illimitée. Livraison en vrac / camion sur devis.', anchor:'#produits', keywords:'sable remblai vrac terrain stabilisation' },
    // About
    { tag:'À PROPOS', title:'CARRIÈRE KACOU — Notre Histoire', desc:'Carrière Kacou opère depuis 2016 dans l\'extraction et la commercialisation de sable de lagune en Côte d\'Ivoire. Number one du sable de lagune certifié.', anchor:'#apropos', keywords:'histoire entreprise 2016 sable lagune abidjan côte d\'ivoire' },
    { tag:'À PROPOS', title:'Certification & Normes Qualité', desc:'Tous nos produits sont conformes aux normes NF P 18-545 et certifiés LBTP. Laboratoire interne avec 500+ analyses/mois.', anchor:'#apropos', keywords:'certification qualité iso lbtp norme nf p 18 545' },
    { tag:'À PROPOS', title:'Flotte Logistique', desc:'50 camions-bennes de 25 à 40 tonnes. Livraison 24h/24 et 7j/7 pour éviter toute interruption de chantier.', anchor:'#apropos', keywords:'livraison camion flotte transport logistique' },
    // Team
    { tag:'ÉQUIPE', title:'Kacou Marie-Ange Barbara — Présidente Directrice Générale', desc:'Fondatrice et Présidente Directrice Générale. 17 ans d\'expertise en Afrique de l\'Ouest.', anchor:'#apropos', keywords:'pdg directrice fondatrice kacou marie-ange barbara' },
    { tag:'ÉQUIPE', title:'Ikpekaogu Simon — Directeur des Opérations', desc:'Expert en optimisation logistique et gestion des sites d\'extraction. Supervise 180 opérateurs.', anchor:'#apropos', keywords:'directeur opérations logistique ikpekaogu simon' },
    { tag:'ÉQUIPE', title:'Temple Chibuzo — Directeur Technique', desc:'Garant de la conformité LBTP. Expert normes NF P 18-545.', anchor:'#apropos', keywords:'directeur technique temple chibuzo lbtp' },
    // FAQ
    { tag:'FAQ', title:'Normes des sables', desc:'Tous nos sables sont conformes à la norme NF P 18-545. Tests granulométriques et chimiques hebdomadaires au LBTP.', anchor:'#faq', keywords:'norme sable qualité test granulométrie' },
    { tag:'FAQ', title:'Livraison — Comment ça fonctionne ?', desc:'Flotte de 50 camions-bennes de 25 à 40 tonnes. Livraison 24h/24 et 7j/7.', anchor:'#faq', keywords:'livraison délai camion commande' },
    { tag:'FAQ', title:'Commande par téléphone', desc:'Notre service commercial est disponible du lundi au samedi pour toute commande ou devis.', anchor:'#faq', keywords:'téléphone commande contact service' },
    { tag:'FAQ', title:'Zones d\'extraction', desc:'Site de Songon Binbresso, Abidjan, Côte d\'Ivoire.', anchor:'#faq', keywords:'extraction site songon binbresso abidjan localisation' },
    { tag:'FAQ', title:'Tarifs dégressifs', desc:'Remise de gros volume pour commandes dépassant 1000 tonnes. Négociable avec nos chargés d\'affaires.', anchor:'#faq', keywords:'prix tarif remise volume discount devis' },
    // Careers
    { tag:'CARRIÈRES', title:'CHAUFFEUR POIDS LOURDS (H/F)', desc:'Permis C/E requis. 5 ans d\'expérience minimum. Zone Abidjan. CDI temps plein.', anchor:'#carrieres', keywords:'chauffeur poids lourds emploi recrutement cdi' },
    { tag:'CARRIÈRES', title:'INGÉNIEUR QUALITÉ MINES', desc:'Bac+5 Géologie/Mines, certifié LBTP. Contrôle qualité granulométrique. CDI Abidjan.', anchor:'#carrieres', keywords:'ingénieur qualité mines géologie emploi recrutement' },
    { tag:'CARRIÈRES', title:'CONDUCTEUR D\'ENGINS', desc:'CACES R482 requis. Site Songon. CDD 12 mois. Conduite de pelles et chargeuses.', anchor:'#carrieres', keywords:'conducteur engins pelle chargeuse caces songon' },
    // Contact
    { tag:'CONTACT', title:'Contacter CARRIÈRE KACOU', desc:'WhatsApp, Gmail, LinkedIn, TikTok. Siège : Songon Binbresso, Abidjan. Tel : +225 07 07 99 62 67.', anchor:'#contact', keywords:'contact whatsapp email téléphone adresse abidjan' },
    { tag:'CONTACT', title:'Demander un Devis', desc:'Remplissez le formulaire de contact ou contactez-nous directement via WhatsApp pour un devis rapide.', anchor:'#contact', keywords:'devis prix commande quantité formulaire' },
];

function normalizeStr(str) {
    return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function handleSearch(val) {
    const mobileInput = document.getElementById('mobileSearchInput');
    const desktopInput = document.getElementById('searchInput');
    // Sync both inputs
    if (mobileInput && mobileInput.value !== val) mobileInput.value = val;
    if (desktopInput && desktopInput.value !== val) desktopInput.value = val;

    const query = val.trim();
    if (query.length < 2) { closeSearchResults(); return; }
    const q = normalizeStr(query);
    const results = SEARCH_INDEX.filter(item => {
        const haystack = normalizeStr(item.title + ' ' + item.desc + ' ' + item.keywords);
        return q.split(' ').every(word => word.length < 2 || haystack.includes(word));
    });
    showSearchResults(query, results);
}

function showSearchResults(query, results) {
    const overlay = document.getElementById('search-results-overlay');
    const list = document.getElementById('searchResultsList');
    const title = document.getElementById('searchResultsTitle');
    title.textContent = results.length > 0
        ? `${results.length} RÉSULTAT${results.length > 1 ? 'S' : ''} POUR "${query.toUpperCase()}"`
        : `AUCUN RÉSULTAT POUR "${query.toUpperCase()}"`;
    if (results.length === 0) {
        list.innerHTML = '<div class="search-no-results"><i class="fas fa-search" style="color:var(--primary);margin-right:10px;"></i> Aucun résultat trouvé. Essayez : sable, gravier, livraison, devis, carrières, contact…</div>';
    } else {
        list.innerHTML = results.map(r => `
            <div class="search-result-item" onclick="goToResult('${r.anchor}')">
                <div><span class="search-result-tag">${r.tag}</span></div>
                <div class="search-result-content">
                    <h4>${r.title}</h4>
                    <p>${r.desc}</p>
                </div>
                <i class="fas fa-arrow-right search-result-arrow"></i>
            </div>
        `).join('');
    }
    overlay.classList.add('visible');
}

function goToResult(anchor) {
    closeSearchResults();
    closeMobileNav();
    const pageParPourAncre = {
        '#accueil': 'index.html',
        '#apropos': 'a-propos.html',
        '#produits': 'produits.html',
        '#faq': 'produits.html',
        '#carrieres': 'carrieres.html',
        '#contact': 'contact.html'
    };
    const page = pageParPourAncre[anchor] || 'index.html';
    const cible = page + anchor;

    // Si on est déjà sur la bonne page, on scrolle simplement.
    if (window.location.pathname.endsWith(page) || (page === 'index.html' && (window.location.pathname === '/' || window.location.pathname.endsWith('/')))) {
        const el = document.querySelector(anchor);
        if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    }
    window.location.href = cible;
}

function closeSearchResults() {
    document.getElementById('search-results-overlay').classList.remove('visible');
}

function toggleSearch() {
    const w = document.getElementById('searchWrapper');
    const icon = document.getElementById('searchIcon');
    w.classList.toggle('open');
    if (w.classList.contains('open')) { document.getElementById('searchInput').focus(); icon.className = 'fas fa-times'; }
    else { icon.className = 'fas fa-search'; closeSearchResults(); document.getElementById('searchInput').value = ''; }
}
function handleSearchKey(e) {
    if (e.key === 'Escape') { toggleSearch(); closeSearchResults(); }
    if (e.key === 'Enter') handleSearch(e.target.value);
}
document.addEventListener('click', e => {
    if (!e.target.closest('#searchWrapper') && !e.target.closest('#search-results-overlay') && !e.target.closest('#mobileSearchInput')) {
        const w = document.getElementById('searchWrapper');
        if (w.classList.contains('open')) toggleSearch();
    }
});

// ===============================================================
// MOBILE NAV
// ===============================================================
function toggleMobileNav() {
    document.getElementById('mobileNav').classList.toggle('open');
    document.getElementById('hamburger').classList.toggle('open');
}
function closeMobileNav() {
    document.getElementById('mobileNav').classList.remove('open');
    document.getElementById('hamburger').classList.remove('open');
}

// ===============================================================
// AUTH
// ===============================================================
function toggleAuth() {
    const o = document.getElementById('auth-overlay');
    if (!o.classList.contains('active')) { o.classList.add('active'); requestAnimationFrame(() => o.classList.add('visible')); document.body.style.overflow = 'hidden'; }
    else { o.classList.remove('visible'); setTimeout(() => { o.classList.remove('active'); document.body.style.overflow = ''; }, 400); }
}
function handleAuthSubmit(e) { e.preventDefault(); showNotif('✓ Connexion en cours... (démo)'); toggleAuth(); }

// ===============================================================
// IMAGE MODAL
// ===============================================================
function viewImg(src) {
    document.getElementById('modalImg').src = src + '?q=90&w=1600';
    document.getElementById('imgModal').classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeImgModal() {
    document.getElementById('imgModal').classList.remove('open');
    document.body.style.overflow = '';
}

// ===============================================================
// BIO MODAL (Direction Générale)
// ===============================================================
const bioData = {
    jean: {
        img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&h=400&fit=crop',
        name: 'Kacou Marie-Ange Barbara',
        roleKey: 'bio_jean_role',
        longKey: 'bio_jean_long',
        badges: ['PDG · Fondatrice', 'Direction Générale', 'Secteur Minier']
    },
    sarah: {
        img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&h=400&fit=crop',
        name: 'Ikpekaogu Simon',
        roleKey: 'bio_sarah_role',
        longKey: 'bio_sarah_long',
        badges: ['Directeur des Opérations', 'Logistique Industrielle', 'Production']
    },
    marc: {
        img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&h=400&fit=crop',
        name: 'Temple Chibuzo',
        roleKey: 'bio_marc_role',
        longKey: 'bio_marc_long',
        badges: ['Directeur Technique', 'Contrôle Qualité', 'LBTP Expert']
    }
};
function openBio(key) {
    const d = bioData[key];
    document.getElementById('bioImg').src = d.img;
    document.getElementById('bioName').textContent = d.name;
    document.getElementById('bioRole').textContent = t(d.roleKey);
    document.getElementById('bioParagraph').textContent = t(d.longKey);
    document.getElementById('bioBadges').innerHTML = d.badges.map(b => `<span style="border:1px solid #333;padding:5px 12px;font-size:10px;font-weight:800;letter-spacing:1px;color:var(--text-dim);text-transform:uppercase;">${b}</span>`).join('');
    document.getElementById('bioModal').classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeBio() {
    document.getElementById('bioModal').classList.remove('open');
    document.body.style.overflow = '';
}

// ===============================================================
// DOWNLOAD MODAL — generates real downloadable PDF-like content
// ===============================================================
// ---------------------------------------------------------------
// FICHES TECHNIQUES ENRICHIES
// ---------------------------------------------------------------
const prodSpecs = {
    1: {
        nameKey: 'p1_name',
        file: 'FT-SL02-CARRIÈRE KACOU.pdf',
        desc: 'Sable de dragage lagunaire, lavé et tamisé, idéal pour les travaux de finition fine, enduits intérieurs/extérieurs et mortiers de jointoiement. Testé et certifié LBTP Abidjan.',
        specs: [
            { icon: 'fa-layer-group',    label: 'Type de sable',              value: 'Sable lagunaire — dragage lavé' },
            { icon: 'fa-hard-hat',       label: 'Usage recommandé',           value: 'Enduits, mortiers fins, jointoiement, carrelage' },
            { icon: 'fa-ruler-combined', label: 'Granulométrie',              value: '0 / 2 mm — Classe B (NF P 18-545)' },
            { icon: 'fa-weight-hanging', label: 'Poids / Tonnage',            value: '1.6 T/m³ — Livraison à partir de 5 T' },
            { icon: 'fa-truck',          label: 'Capacité camion',            value: '25 T (8×4) · 30–40 T (semi-remorque)' },
            { icon: 'fa-tint',           label: 'Humidité',                   value: '≤ 5 % (sable lavé, drainage contrôlé)' },
            { icon: 'fa-map-marker-alt', label: 'Origine',                    value: 'Carrière Songon Binbresso, Abidjan · CI' },
            { icon: 'fa-cubes',          label: 'Compatibilité béton/briques', value: '✓ Mortier · ✓ Briques · ✗ Béton structurel' }
        ]
    },
    2: {
        nameKey: 'p2_name',
        file: 'FT-GC515-CARRIÈRE KACOU.pdf',
        desc: 'Granulat concassé haute résistance issu de la carrière de Songon Binbresso. Destiné aux ouvrages exigeants : dalles de béton armé, fondations, routes et structures industrielles. Conformité NF P 18-545.',
        specs: [
            { icon: 'fa-layer-group',    label: 'Type de sable',              value: 'Gravier concassé — roche éruptive' },
            { icon: 'fa-hard-hat',       label: 'Usage recommandé',           value: 'Béton armé, dalles, fondations, voirie' },
            { icon: 'fa-ruler-combined', label: 'Granulométrie',              value: '5 / 15 mm — Classe A (NF P 18-545)' },
            { icon: 'fa-weight-hanging', label: 'Poids / Tonnage',            value: '1.8 T/m³ — Livraison de 5 à 60 T' },
            { icon: 'fa-truck',          label: 'Capacité camion',            value: '25 T (8×4) · 30–40 T (semi-remorque)' },
            { icon: 'fa-tint',           label: 'Humidité',                   value: '< 2 % (matériau concassé sec)' },
            { icon: 'fa-map-marker-alt', label: 'Origine',                    value: 'Carrière Songon Binbresso, Abidjan · CI' },
            { icon: 'fa-cubes',          label: 'Compatibilité béton/briques', value: '✓ Béton armé · ✓ Béton de propreté · ✓ Fondations' }
        ]
    },
    3: {
        nameKey: 'p3_name',
        file: 'FT-SR-CARRIÈRE KACOU.pdf',
        desc: 'Sable brut non lavé, idéal pour les remblais, la stabilisation de sols et les terrassements de grande envergure. Disponible en vrac avec livraison directe sur chantier par camion-benne.',
        specs: [
            { icon: 'fa-layer-group',    label: 'Type de sable',              value: 'Sable de remblai — sable brut non lavé' },
            { icon: 'fa-hard-hat',       label: 'Usage recommandé',           value: 'Remblais, stabilisation de sols, terrassements' },
            { icon: 'fa-ruler-combined', label: 'Granulométrie',              value: '0 / 20 mm — Non classé (tout-venant)' },
            { icon: 'fa-weight-hanging', label: 'Poids / Tonnage',            value: '1.5 T/m³ — Capacité illimitée, prix sur devis' },
            { icon: 'fa-truck',          label: 'Capacité camion',            value: '20 T (benne) · 30–40 T (semi-remorque)' },
            { icon: 'fa-tint',           label: 'Humidité',                   value: 'Variable selon saison (8–15 %) — livraison vrac' },
            { icon: 'fa-map-marker-alt', label: 'Origine',                    value: 'Site de Songon, Abidjan · Côte d\'Ivoire' },
            { icon: 'fa-cubes',          label: 'Compatibilité béton/briques', value: '✗ Béton structurel · ✗ Mortier fin · ✓ Remblai uniquement' }
        ]
    },
    4: {
        nameKey: 'p4_name',
        file: 'FT-GC05-CARRIÈRE KACOU.pdf',
        desc: 'Granulat fin concassé issu de la carrière de Songon Binbresso. Destiné aux sous-couches, plateformes compactées et à la fabrication de blocs.',
        specs: [
            { icon: 'fa-layer-group',    label: 'Type de sable',              value: 'Gravier concassé — roche éruptive' },
            { icon: 'fa-hard-hat',       label: 'Usage recommandé',           value: 'Sous-couche, plateformes compactées, blocs' },
            { icon: 'fa-ruler-combined', label: 'Granulométrie',              value: '0 / 5 mm' },
            { icon: 'fa-weight-hanging', label: 'Poids / Tonnage',            value: '1.8 T/m³ — Livraison de 5 à 60 T' },
            { icon: 'fa-truck',          label: 'Capacité camion',            value: '25 T (8×4) · 30–40 T (semi-remorque)' },
            { icon: 'fa-tint',           label: 'Humidité',                   value: '< 2 % (matériau concassé sec)' },
            { icon: 'fa-map-marker-alt', label: 'Origine',                    value: 'Carrière Songon Binbresso, Abidjan · CI' },
            { icon: 'fa-cubes',          label: 'Compatibilité béton/briques', value: '✓ Sous-couche · ✓ Plateformes · ✓ Blocs' }
        ]
    },
    5: {
        nameKey: 'p5_name',
        file: 'FT-GC525-CARRIÈRE KACOU.pdf',
        desc: 'Granulat concassé issu de la carrière de Songon Binbresso. Destiné au béton, aux dalles, aux fondations et à la voirie.',
        specs: [
            { icon: 'fa-layer-group',    label: 'Type de sable',              value: 'Gravier concassé — roche éruptive' },
            { icon: 'fa-hard-hat',       label: 'Usage recommandé',           value: 'Béton, dalles, fondations, voirie' },
            { icon: 'fa-ruler-combined', label: 'Granulométrie',              value: '5 / 25 mm' },
            { icon: 'fa-weight-hanging', label: 'Poids / Tonnage',            value: '1.8 T/m³ — Livraison de 5 à 60 T' },
            { icon: 'fa-truck',          label: 'Capacité camion',            value: '25 T (8×4) · 30–40 T (semi-remorque)' },
            { icon: 'fa-tint',           label: 'Humidité',                   value: '< 2 % (matériau concassé sec)' },
            { icon: 'fa-map-marker-alt', label: 'Origine',                    value: 'Carrière Songon Binbresso, Abidjan · CI' },
            { icon: 'fa-cubes',          label: 'Compatibilité béton/briques', value: '✓ Béton · ✓ Fondations · ✓ Voirie' }
        ]
    }
};

let currentDlProduct = 1;

function openDownload(id) {
    currentDlProduct = id;
    const spec = prodSpecs[id];
    document.getElementById('dlTitle').textContent = t(spec.nameKey);
    document.getElementById('dlDesc').textContent = spec.desc;

    // Build specs table
    const tbody = document.getElementById('dlSpecsTable');
    tbody.innerHTML = spec.specs.map((row, i) => `
        <tr style="border-bottom:1px solid ${i === spec.specs.length-1 ? 'transparent' : '#151515'};">
            <td style="padding:10px 12px 10px 0;width:38%;vertical-align:top;">
                <span style="display:flex;align-items:center;gap:8px;color:#666;font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;">
                    <i class="fas ${row.icon}" style="color:var(--primary);width:14px;text-align:center;font-size:11px;flex-shrink:0;"></i>
                    ${row.label}
                </span>
            </td>
            <td style="padding:10px 0 10px 12px;vertical-align:top;font-size:13px;font-weight:700;color:#fff;border-left:1px solid #1a1a1a;">${row.value}</td>
        </tr>
    `).join('');

    document.getElementById('dlModal').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeDownload() {
    document.getElementById('dlModal').classList.remove('open');
    document.body.style.overflow = '';
}

function downloadSpec() {
    const spec = prodSpecs[currentDlProduct];
    const name = t(spec.nameKey);
    const dateStr = new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' });

    const rows = spec.specs.map((row, i) => `
        <tr style="background:${i % 2 === 0 ? '#fff' : '#f8f9fa'};">
            <td style="padding:9px 14px;font-size:10px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;width:38%;border-bottom:1px solid #e5e7eb;vertical-align:top;">${row.label}</td>
            <td style="padding:9px 14px;font-size:11.5px;font-weight:700;color:#111;border-bottom:1px solid #e5e7eb;vertical-align:top;">${row.value}</td>
        </tr>`).join('');

    const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<title>FT — ${name} — CARRIÈRE KACOU</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box;}
  @page{size:A4 portrait;margin:0;}
  html,body{width:210mm;background:#f0f0f0;font-family:Arial,Helvetica,sans-serif;}

  /* La feuille A4 centrée */
  .page{
    width:210mm;min-height:297mm;background:#fff;
    margin:0 auto;
    box-shadow:0 0 30px rgba(0,0,0,0.15);
    position:relative;
    overflow:hidden;
  }

  .top-bar{background:#25D366;height:10px;width:100%;}

  .header{background:#111;padding:22px 28px 18px;display:flex;justify-content:space-between;align-items:flex-start;}
  .logo{font-size:24px;font-weight:900;letter-spacing:4px;color:#fff;}
  .logo span{color:#25D366;}
  .logo-sub{font-size:7.5px;letter-spacing:2px;color:#ffffff;margin-top:5px;text-transform:uppercase;}
  .header-right{text-align:right;}
  .ft-label{font-size:10px;font-weight:900;letter-spacing:3px;color:#25D366;text-transform:uppercase;}
  .ft-date{font-size:8.5px;color:#ffffff;margin-top:5px;}

  .gold-line{height:2px;background:#25D366;}

  .prod-block{background:#111;padding:16px 28px 20px;}
  .prod-name{font-size:20px;font-weight:900;letter-spacing:2px;color:#fff;text-transform:uppercase;margin-bottom:10px;}
  .badges{display:flex;gap:7px;flex-wrap:wrap;}
  .badge{border:1px solid #25D366;color:#25D366;font-size:7.5px;font-weight:900;letter-spacing:1.5px;padding:3px 9px;text-transform:uppercase;background:rgba(37,211,102,0.08);}

  .section{padding:20px 28px 0;}
  .section-title{font-size:10px;font-weight:900;letter-spacing:3px;color:#25D366;text-transform:uppercase;margin-bottom:12px;display:flex;align-items:center;gap:8px;}
  .section-title::before{content:'';display:inline-block;width:4px;height:14px;background:#25D366;flex-shrink:0;}

  table{width:100%;border-collapse:collapse;}

  .desc-block{margin:18px 28px 0;background:#f9fafb;border-left:4px solid #25D366;padding:13px 16px;}
  .desc-block p{font-size:11px;color:#374151;line-height:1.85;}

  .footer-gold{height:2px;background:#25D366;position:absolute;bottom:36px;left:0;width:100%;}
  .footer{background:#111;padding:10px 28px;display:flex;justify-content:space-between;align-items:center;position:absolute;bottom:0;left:0;width:100%;}
  .footer-left{font-size:8px;color:#ffffff;}
  .footer-left strong{color:#25D366;display:block;font-size:8px;letter-spacing:1px;text-transform:uppercase;margin-bottom:2px;}
  .footer-right{font-size:7.5px;color:#555;}
</style>
</head>
<body>
<div class="page">
  <div class="top-bar"></div>
  <div class="header">
    <div>
      <div class="logo">CARRIÈRE <span>KACOU</span></div>
      <div class="logo-sub">Industrial Mining Solutions · Abidjan · Côte d'Ivoire</div>
    </div>
    <div class="header-right">
      <div class="ft-label">Fiche Technique</div>
      <div class="ft-date">Émis le ${dateStr}</div>
    </div>
  </div>
  <div class="gold-line"></div>
  <div class="prod-block">
    <div class="prod-name">${name}</div>
    <div class="badges">
      <span class="badge">✓ Certifié LBTP</span>
      <span class="badge">✓ NF P 18-545</span>
      <span class="badge">✓ ISO 9001:2015</span>
    </div>
  </div>
  <div class="section">
    <div class="section-title">Caractéristiques Techniques</div>
    <table>${rows}</table>
  </div>
  <div class="desc-block">
    <p>${spec.desc}</p>
  </div>
  <div class="footer-gold"></div>
  <div class="footer">
    <div class="footer-left">
      <strong>Contact Commercial</strong>
      contact@carriere-kacou.com &nbsp;·&nbsp; +225 07 07 99 62 67 &nbsp;·&nbsp; Songon Binbresso, Abidjan
    </div>
    <div class="footer-right">© 2026 CARRIÈRE KACOU</div>
  </div>
</div>
</body>
</html>`;

    // Crée un Blob et ouvre dans un nouvel onglet — clic droit > Enregistrer sous
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url  = URL.createObjectURL(blob);
    const win  = window.open(url, '_blank');
    if (!win) {
        // Fallback : téléchargement direct du HTML si popup bloquée
        const a = document.createElement('a');
        a.href = url; a.download = spec.file.replace('.pdf', '.html'); a.click();
    }
    setTimeout(() => URL.revokeObjectURL(url), 10000);

    showNotif('📄 Fiche ouverte — clic droit › Enregistrer sous');
    setTimeout(closeDownload, 700);
}


// ===============================================================
// FAQ
// ===============================================================
function toggleFaq(el) { el.classList.toggle('active'); }

// ===============================================================
// CAREERS
// ===============================================================
const jobData = {
    job1: { titleKey: 'job1_title', badges: ['CDI', 'Abidjan', 'Temps plein'] },
    job2: { titleKey: 'job2_title', badges: ['CDI', 'Abidjan', 'Laboratoire'] },
    job3: { titleKey: 'job3_title', badges: ['CDD 12 mois', 'Songon'] }
};
function toggleJobDetails(id) { document.getElementById(id).classList.toggle('open'); }
function openApplyModal(jobKey) {
    const job = jobData[jobKey] || { titleKey: 'job1_title', badges: [] };
    document.getElementById('modal-job-title').textContent = t(job.titleKey);
    document.getElementById('modal-badges').innerHTML = job.badges.map(b => `<span class="job-badge" style="background:rgba(37,211,102,0.08);border-color:rgba(37,211,102,0.3);color:var(--primary);">${b}</span>`).join('');
    document.getElementById('apply-modal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
    goStep(1, true);
}
function closeApplyModal() {
    document.getElementById('apply-modal').style.display = 'none';
    document.body.style.overflow = '';
    // Reset fields
    ['app-firstname','app-lastname','app-email','app-phone','app-city','app-motivation','app-skills'].forEach(function(id){
        const el = document.getElementById(id); if(el) el.value = '';
    });
    const exp = document.getElementById('app-exp'); if(exp) exp.value = '';
    const cons = document.getElementById('app-consent'); if(cons) cons.checked = false;
    document.getElementById('app-avail').value = '';
    document.querySelectorAll('.avail-btn').forEach(function(b){ b.classList.remove('selected'); });
    ['err-firstname','err-lastname','err-email','err-phone','err-city','err-exp','err-motivation','err-consent'].forEach(function(id){
        const el = document.getElementById(id); if(el){ el.textContent=''; el.style.display='none'; }
    });
    document.getElementById('apply-success').style.display = 'none';
    const ch = document.getElementById('success-channels'); if(ch) ch.remove();
}
function setFieldError(id, msg) {
    const el = document.getElementById(id);
    if (el) { el.textContent = msg; el.style.display = msg ? 'block' : 'none'; }
}
function highlightInput(id, hasError) {
    const el = document.getElementById(id);
    if (el) el.style.borderColor = hasError ? '#f87171' : '#222';
}
function validateStep1() {
    let ok = true;
    const firstname = (document.getElementById('app-firstname')?.value || '').trim();
    const lastname  = (document.getElementById('app-lastname')?.value  || '').trim();
    const email     = (document.getElementById('app-email')?.value     || '').trim();
    const phone     = (document.getElementById('app-phone')?.value     || '').trim();
    const city      = (document.getElementById('app-city')?.value      || '').trim();
    const exp       = (document.getElementById('app-exp')?.value       || '').trim();

    if (!firstname) { setFieldError('err-firstname', 'Le prénom est obligatoire.'); highlightInput('app-firstname', true); ok = false; }
    else { setFieldError('err-firstname', ''); highlightInput('app-firstname', false); }

    if (!lastname)  { setFieldError('err-lastname', 'Le nom est obligatoire.'); highlightInput('app-lastname', true); ok = false; }
    else { setFieldError('err-lastname', ''); highlightInput('app-lastname', false); }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) { setFieldError('err-email', "L'adresse e-mail est obligatoire."); highlightInput('app-email', true); ok = false; }
    else if (!emailRegex.test(email)) { setFieldError('err-email', 'Veuillez entrer une adresse e-mail valide.'); highlightInput('app-email', true); ok = false; }
    else { setFieldError('err-email', ''); highlightInput('app-email', false); }

    if (!phone) { setFieldError('err-phone', 'Le numéro de téléphone est obligatoire.'); highlightInput('app-phone', true); ok = false; }
    else { setFieldError('err-phone', ''); highlightInput('app-phone', false); }

    if (!city)  { setFieldError('err-city', 'La ville est obligatoire.'); highlightInput('app-city', true); ok = false; }
    else { setFieldError('err-city', ''); highlightInput('app-city', false); }

    if (!exp)   { setFieldError('err-exp', "Veuillez sélectionner votre niveau d'expérience."); highlightInput('app-exp', true); ok = false; }
    else { setFieldError('err-exp', ''); highlightInput('app-exp', false); }

    return ok;
}
function validateStep2() {
    let ok = true;
    const motiv = (document.getElementById('app-motivation')?.value || '').trim();
    if (!motiv || motiv.length < 20) {
        setFieldError('err-motivation', 'Veuillez décrire votre motivation (20 caractères minimum).');
        highlightInput('app-motivation', true); ok = false;
    } else { setFieldError('err-motivation', ''); highlightInput('app-motivation', false); }
    return ok;
}
function goStep(n, silent) {
    if (!silent) {
        const currentStep = [1,2].find(i => {
            const s = document.getElementById('apply-step-'+i);
            return s && s.style.display !== 'none';
        });
        if (currentStep === 1 && n === 2 && !validateStep1()) return;
    }
    [1,2].forEach(i => {
        const s = document.getElementById('apply-step-'+i);
        const tab = document.getElementById('tab-'+i);
        if (s) s.style.display = i === n ? 'block' : 'none';
        if (tab) {
            if (i === n) { tab.style.color = 'var(--primary)'; tab.style.borderBottomColor = 'var(--primary)'; }
            else { tab.style.color = '#333'; tab.style.borderBottomColor = 'transparent'; }
        }
    });
    document.getElementById('apply-success').style.display = 'none';
}
function selectAvail(btn) {
    document.querySelectorAll('.avail-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    document.getElementById('app-avail').value = btn.dataset.value;
}
function showFileName(input, nameId, dropId) {
    if (input.files[0]) {
        document.getElementById(nameId).textContent = '✓ ' + input.files[0].name;
        document.getElementById(dropId).classList.add('has-file');
    }
}
function handleDragOver(e) { e.preventDefault(); }
function handleDrop(e, inputId, nameId) {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f) { document.getElementById(inputId).files = e.dataTransfer.files; document.getElementById(nameId).textContent = '✓ ' + f.name; }
}
function submitApplication() {
    if (!validateStep2()) return;
    const consent = document.getElementById('app-consent').checked;
    if (!consent) { const ec = document.getElementById('err-consent'); ec.textContent = 'Vous devez accepter la politique de confidentialité.'; ec.style.display = 'block'; return; }
    document.getElementById('err-consent').textContent = '';

    // Collect form data
    const prenom    = (document.getElementById('app-firstname')?.value || '').trim();
    const nom       = (document.getElementById('app-lastname')?.value  || '').trim();
    const email     = (document.getElementById('app-email')?.value     || '').trim();
    const phone     = (document.getElementById('app-phone')?.value     || '').trim();
    const ville     = (document.getElementById('app-city')?.value      || '').trim();
    const exp       = (document.getElementById('app-exp')?.value       || '').trim();
    const avail     = (document.getElementById('app-avail')?.value     || '').trim();
    const motiv     = (document.getElementById('app-motivation')?.value|| '').trim();
    const skills    = (document.getElementById('app-skills')?.value    || '').trim();
    const poste     = document.getElementById('modal-job-title')?.textContent || 'Poste non précisé';
    const ref       = 'SPG-' + Date.now().toString().slice(-6);

    // ── 1. MESSAGE WHATSAPP ──────────────────────────────────────
    const waMsg =
`📋 *CANDIDATURE — CARRIÈRE KACOU*
Réf : ${ref}

👤 *Candidat :* ${prenom} ${nom}
📌 *Poste visé :* ${poste}

📧 *Email :* ${email || 'Non renseigné'}
📞 *Téléphone :* ${phone || 'Non renseigné'}
🏙️ *Ville :* ${ville || 'Non renseignée'}
🕐 *Expérience :* ${exp || 'Non renseignée'}
📅 *Disponibilité :* ${avail || 'Non précisée'}

💬 *Motivation :*
${motiv || 'Non renseignée'}

🛠️ *Compétences :* ${skills || 'Non renseignées'}

`;

    // ── 2. EMAIL AVEC CV EN PJ (mailto) ─────────────────────────
    const emailTo      = 'rh@carriere-kacou.com'; // ← REMPLACEZ PAR VOTRE EMAIL RH
    const emailSubject = `[CANDIDATURE] ${poste} — ${prenom} ${nom} — Réf ${ref}`;
    const emailBody    =
`Bonjour,

Veuillez trouver ci-joint le CV de ${prenom} ${nom} pour le poste de ${poste}.

--- RÉCAPITULATIF DE LA CANDIDATURE ---
Référence  : ${ref}
Poste      : ${poste}
Candidat   : ${prenom} ${nom}
Email      : ${email || 'Non renseigné'}
Téléphone  : ${phone || 'Non renseigné'}
Ville      : ${ville || 'Non renseignée'}
Expérience : ${exp || 'Non renseignée'}
Disponibilité : ${avail || 'Non précisée'}
Compétences : ${skills || 'Non renseignées'}

MOTIVATION :
${motiv || 'Non renseignée'}

`;

    const mailtoLink = `mailto:${emailTo}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    // ── 3. UI : loader → succès → envoi ─────────────────────────
    const btn = document.getElementById('submit-btn');
    document.getElementById('submit-text').style.display = 'none';
    document.getElementById('submit-loader').style.display = 'inline';
    btn.disabled = true;

    setTimeout(() => {
        // Affiche l'écran de succès
        [1,2].forEach(i => { const s = document.getElementById('apply-step-'+i); if (s) s.style.display = 'none'; });
        document.getElementById('apply-success').style.display = 'block';
        document.getElementById('success-ref').textContent = 'Référence : ' + ref;

        btn.disabled = false;
        document.getElementById('submit-text').style.display = 'inline';
        document.getElementById('submit-loader').style.display = 'none';

        const phone_wa = '2250707996267'; // ← REMPLACEZ PAR VOTRE VRAI NUMÉRO WHATSAPP

        // ── Ajoute le bloc d'action dans l'écran de succès ──
        const successBox = document.getElementById('apply-success');
        const oldChannels = document.getElementById('success-channels');
        if (oldChannels) oldChannels.remove();

        const info = document.createElement('div');
        info.id = 'success-channels';
        info.style.cssText = 'margin-top:24px;';
        info.innerHTML = `
            <button id="btn-send-wa" style="width:100%;padding:18px;background:#25D366;color:#fff;border:none;cursor:pointer;font-family:'Inter',sans-serif;font-weight:900;font-size:13px;letter-spacing:1.5px;text-transform:uppercase;display:flex;align-items:center;justify-content:center;gap:10px;transition:opacity 0.2s;" onmouseover="this.style.opacity='0.85'" onmouseout="this.style.opacity='1'">
                <i class="fab fa-whatsapp" style="font-size:1.4rem;"></i> Envoyer ma candidature sur WhatsApp
            </button>
        `;
        successBox.appendChild(info);
        document.getElementById('btn-send-wa').addEventListener('click', function() {
            window.open('https://wa.me/' + phone_wa + '?text=' + encodeURIComponent(waMsg), '_blank');
        });

    }, 1500);
}

// ===============================================================
// NOTIFICATION
// ===============================================================
let notifTimer;
function showNotif(msg) {
    const nb = document.getElementById('notifBox');
    nb.textContent = msg; nb.classList.add('show');
    clearTimeout(notifTimer);
    notifTimer = setTimeout(() => nb.classList.remove('show'), 3000);
}


// ===============================================================
// DEVIS RAPIDE WHATSAPP — sans panier, sans compte
// ===============================================================

// ── Date mode (single day vs range) ──
let _dateMode = 'single';
function setDateMode(mode) {
    _dateMode = mode;
    const isSingle = mode === 'single';
    document.getElementById('date-single-wrap').style.display = isSingle ? 'block' : 'none';
    document.getElementById('date-range-wrap').style.display  = isSingle ? 'none'  : 'block';
    document.getElementById('date-range-error').style.display = 'none';
    const btnOne   = document.getElementById('btn-oneday');
    const btnRange = document.getElementById('btn-range');
    btnOne.style.background   = isSingle ? 'var(--primary)' : '#1a1a1a';
    btnOne.style.color        = isSingle ? '#000' : '#666';
    btnRange.style.background = isSingle ? '#1a1a1a' : 'var(--primary)';
    btnRange.style.color      = isSingle ? '#666' : '#000';
}
function validateDateRange() {
    const from = document.getElementById('qm-date-from').value;
    const to   = document.getElementById('qm-date-to').value;
    const err  = document.getElementById('date-range-error');
    if (from && to && to <= from) {
        err.style.display = 'block';
        document.getElementById('qm-date-to').style.borderColor = '#f87171';
    } else {
        err.style.display = 'none';
        document.getElementById('qm-date-to').style.borderColor = '#222';
    }
}

// ── Delivery mode selector ──
let _deliveryMode = 'livraison';
function selectDelivery(mode) {
    _deliveryMode = mode;
    const dot   = id => document.getElementById('dlv-' + id + '-dot');
    const lbl   = id => document.getElementById('dlv-' + id + '-lbl');
    const gold  = 'rgba(37,211,102,0.4)';
    const plain = '#222';

    ['livraison','retrait'].forEach(m => {
        const isActive = m === mode;
        dot(m).style.background       = isActive ? 'var(--primary)' : 'transparent';
        dot(m).style.borderColor      = isActive ? 'var(--primary)' : '#333';
        dot(m).style.boxShadow        = isActive ? '0 0 0 3px rgba(37,211,102,0.15)' : 'none';
        lbl(m).style.borderColor      = isActive ? gold : plain;
        lbl(m).style.background       = isActive ? 'rgba(37,211,102,0.06)' : '#111';
    });
}

// ── Mode de saisie : 'm3' (par camion) ou 't' (tonnes directes) ou 'mix' (24+20)
let _qtyMode   = 'm3';
let _tonnesSaisies = 0;
let _mixCount24 = 0;
let _mixCount20 = 0;

function setQtyMode(mode) {
    _qtyMode = mode;
    const btnM3  = document.getElementById('btn-mode-m3');
    const btnMix = document.getElementById('btn-mode-mix');
    const btnT   = document.getElementById('btn-mode-t');
    const blkM3  = document.getElementById('qty-mode-m3');
    const blkMix = document.getElementById('qty-mode-mix');
    const blkT   = document.getElementById('qty-mode-t');

    // Reset all buttons style
    [btnM3, btnMix, btnT].forEach(function(b) { if(b){ b.style.background='#1a1a1a'; b.style.color='#666'; } });
    [blkM3, blkMix, blkT].forEach(function(b) { if(b) b.style.display='none'; });

    if (mode === 'm3') {
        btnM3.style.background = 'var(--primary)'; btnM3.style.color = '#000';
        blkM3.style.display = 'block';
        updateOrderSummary();
    } else if (mode === 'mix') {
        btnMix.style.background = 'var(--primary)'; btnMix.style.color = '#000';
        blkMix.style.display = 'block';
        updateMixDisplay();
    } else {
        btnT.style.background = 'var(--primary)'; btnT.style.color = '#000';
        blkT.style.display = 'block';
        updateTonnesDisplay();
    }
}

function adjustMix(type, delta) {
    if (type === 24) {
        _mixCount24 = Math.max(0, Math.min(50, _mixCount24 + delta));
    } else {
        _mixCount20 = Math.max(0, Math.min(50, _mixCount20 + delta));
    }
    updateMixDisplay();
}

function updateMixDisplay() {
    const el24    = document.getElementById('mix-count-24');
    const el20    = document.getElementById('mix-count-20');
    const recap   = document.getElementById('mix-recap');
    const err     = document.getElementById('mix-error');
    const r24     = document.getElementById('mix-recap-24');
    const r20     = document.getElementById('mix-recap-20');
    const rTotal  = document.getElementById('mix-recap-total');

    if (el24) el24.textContent = _mixCount24;
    if (el20) el20.textContent = _mixCount20;

    const totalM3 = (_mixCount24 * 24) + (_mixCount20 * 20);
    const totalCamions = _mixCount24 + _mixCount20;

    if (totalCamions > 0) {
        recap.style.display = 'block';
        if (err) err.style.display = 'none';
        if (r24)    r24.textContent    = _mixCount24 + ' cam.';
        if (r20)    r20.textContent    = _mixCount20 + ' cam.';
        if (rTotal) rTotal.textContent = totalM3 + ' m³';

        let qtyParts = [];
        if (_mixCount24 > 0) qtyParts.push(_mixCount24 + ' camion(s) de 24 m³');
        if (_mixCount20 > 0) qtyParts.push(_mixCount20 + ' camion(s) de 20 m³');
        document.getElementById('qm-qty').value = qtyParts.join(' + ') + ' — Total : ' + totalM3 + ' m³';
    } else {
        recap.style.display = 'none';
        document.getElementById('qm-qty').value = '';
    }
}

// Paliers prédéfinis
const _tonBtns = [25, 30, 40];
function setTonnes(val) {
    _tonnesSaisies = val;
    document.getElementById('qm-tonnes-input').value = val;
    _tonBtns.forEach(function(v) {
        const b = document.getElementById('t-btn-' + v);
        if (!b) return;
        if (v === val) {
            b.style.borderColor = 'var(--primary)'; b.style.color = '#000'; b.style.background = 'var(--primary)';
        } else {
            b.style.borderColor = '#2a2a2a'; b.style.color = '#aaa'; b.style.background = '#1a1a1a';
        }
    });
    updateTonnesDisplay();
}
function resetTonBtn(btn, v) {
    if (v !== _tonnesSaisies) { btn.style.borderColor = '#2a2a2a'; btn.style.color = '#aaa'; btn.style.background = '#1a1a1a'; }
}
function onTonnesInput(val) {
    _tonnesSaisies = parseFloat(val) || 0;
    // désélectionner les paliers
    _tonBtns.forEach(function(v) {
        const b = document.getElementById('t-btn-' + v);
        if (!b) return;
        if (v !== _tonnesSaisies) { b.style.borderColor = '#2a2a2a'; b.style.color = '#aaa'; b.style.background = '#1a1a1a'; }
        else { b.style.borderColor = 'var(--primary)'; b.style.color = '#000'; b.style.background = 'var(--primary)'; }
    });
    updateTonnesDisplay();
}
function updateTonnesDisplay() {
    const recap = document.getElementById('t-recap');
    const err   = document.getElementById('qm-tonnes-error');
    if (_tonnesSaisies > 0) {
        recap.style.display = 'block';
        err.style.display   = 'none';
        document.getElementById('t-recap-tons').textContent   = _tonnesSaisies + ' t';
        const estTrucks = Math.ceil(_tonnesSaisies / 14);
        document.getElementById('t-recap-trucks').textContent = '≈ ' + estTrucks + ' camion' + (estTrucks > 1 ? 's' : '');
        document.getElementById('qm-qty').value = _tonnesSaisies + ' tonnes (≈ ' + estTrucks + ' camion' + (estTrucks > 1 ? 's' : '') + ')';
    } else {
        recap.style.display = 'none';
        document.getElementById('qm-qty').value = '';
    }
}

// Pricing state
let _pricePerTruck = 0;
let _tonsPerTruck  = 24;   // défaut : 24 m³
let _truckCount    = 1;
let _truckTypeSelected = 24;

function formatXOF(n) {
    return n.toLocaleString('fr-FR') + ' FCFA';
}
function updateOrderSummary() {
    const total = _truckCount * _tonsPerTruck;
    document.getElementById('qm-truck-count').textContent  = _truckCount;
    document.getElementById('qm-truck-slider').value       = _truckCount;
    document.getElementById('qm-total-tons').textContent   = total + ' m³';
    const typeEl = document.getElementById('qm-truck-type-display');
    if (typeEl) typeEl.textContent = _tonsPerTruck + ' m³';
    const qty = _truckCount + ' camion(s) de ' + _tonsPerTruck + ' m³ — ' + total + ' m³';
    document.getElementById('qm-qty').value = qty;
}
const _truckTypes = [12, 24, 20];
function selectTruckType(tons) {
    _tonsPerTruck = tons;
    _truckTypeSelected = tons;

    let anyFound = false;
    _truckTypes.forEach(function(t) {
        const lbl = document.getElementById('truck-' + t + '-lbl');
        if (!lbl) return;
        anyFound = true;
        const icon = lbl.querySelector('i');
        const span = lbl.querySelector('span');
        if (t === tons) {
            lbl.style.borderColor = 'var(--primary)';
            lbl.style.background  = 'rgba(37,211,102,0.08)';
            if (icon) icon.style.color = 'var(--primary)';
            if (span) span.style.color = 'var(--primary)';
        } else {
            lbl.style.borderColor = '#222';
            lbl.style.background  = '#111';
            if (icon) icon.style.color = '#666';
            if (span) span.style.color = '#ffffff';
        }
    });
    if (!anyFound) return;
    updateOrderSummary();
}
function adjustTrucks(delta) {
    _truckCount = Math.max(1, Math.min(50, _truckCount + delta));
    updateOrderSummary();
}
function syncTruckSlider(val) {
    _truckCount = parseInt(val);
    updateOrderSummary();
}

function openQuoteModal(productName, pricePerTruck, tonsPerTruck) {
    document.getElementById('qm-product').textContent = productName;
    _pricePerTruck = 0;       // prix supprimé du formulaire
    _tonsPerTruck  = 24;      // défaut : 24 m³
    _truckTypeSelected = 24;
    _truckCount    = 1;

    // Init truck type selector
    selectTruckType(24);

    // Réinitialiser le mode de saisie (m³ par défaut)
    _qtyMode = 'm3';
    _tonnesSaisies = 0;
    _mixCount24 = 0;
    _mixCount20 = 0;
    setQtyMode('m3');
    const tonnesInput = document.getElementById('qm-tonnes-input');
    if (tonnesInput) tonnesInput.value = '';
    const tRecap = document.getElementById('t-recap');
    if (tRecap) tRecap.style.display = 'none';

    document.getElementById('qm-city').value         = '';
    document.getElementById('qm-name').value         = '';
    document.getElementById('qm-phone').value        = '';
    const addrInput = document.getElementById('qm-address');
    addrInput.value = '';
    addrInput.dataset.mapsUrl = '';
    addrInput.dataset.gpsNote = '';
    stopGPSWatch();
    _gpsCoords = null;
    document.getElementById('gps-status').style.display   = 'none';
    document.getElementById('gps-link-wrap').style.display = 'none';
    const gpsErr = document.getElementById('qm-gps-error');
    if (gpsErr) gpsErr.style.display = 'none';
    const phoneErr = document.getElementById('qm-phone-error');
    if (phoneErr) phoneErr.style.display = 'none';
    const gpsBtn = document.getElementById('btn-gps');
    if (gpsBtn) { gpsBtn.innerHTML = '<i class="fas fa-crosshairs" style="font-size:11px;"></i> Ma position GPS'; gpsBtn.disabled = false; }
    document.getElementById('qm-zone').value         = '';
    document.getElementById('qm-date').value         = '';
    document.getElementById('qm-date-from').value    = '';
    document.getElementById('qm-date-to').value      = '';
    document.getElementById('date-range-error').style.display = 'none';
    document.getElementById('qm-urgency').value      = 'Standard';
    document.getElementById('qm-instructions').value = '';
    setDateMode('single');
    selectDelivery('livraison');
    const modal = document.getElementById('quote-modal');
    modal.style.display = 'flex';
    modal.scrollTop = 0;
    document.body.style.overflow = 'hidden';
}

// ── Géolocalisation ──
let _gpsCoords = null;
let _leafletMap = null;
let _leafletMarker = null;

let _gpsWatchId = null;
let _gpsTimer = null;
let _leafletCircle = null;

function stopGPSWatch() {
    if (_gpsWatchId !== null && navigator.geolocation) navigator.geolocation.clearWatch(_gpsWatchId);
    _gpsWatchId = null;
    if (_gpsTimer) { clearTimeout(_gpsTimer); _gpsTimer = null; }
}

// Enregistre la position (captée par le GPS ou placée à la main) dans tout le formulaire
function applyGPSPosition(latNum, lngNum, accuracy, manual) {
    _gpsCoords = { lat: latNum, lng: lngNum, accuracy: accuracy, manual: !!manual };
    const lat = latNum.toFixed(6);
    const lng = lngNum.toFixed(6);
    const mapsUrl = 'https://www.google.com/maps?q=' + lat + ',' + lng;

    const addrEl = document.getElementById('qm-address');
    if (!addrEl.value || addrEl.value.startsWith('GPS :')) {
        addrEl.value = 'GPS : ' + lat + ', ' + lng;
    }
    addrEl.dataset.mapsUrl = mapsUrl;
    addrEl.dataset.gpsNote = manual
        ? ' (position placée sur la carte par le client)'
        : (accuracy ? ' (précision GPS ≈ ±' + Math.round(accuracy) + ' m)' : '');

    document.getElementById('gps-coords-text').textContent =
        lat + ', ' + lng + ((!manual && accuracy) ? '  ±' + Math.round(accuracy) + ' m' : '');
    document.getElementById('gps-map-link').href = mapsUrl;
    document.getElementById('gps-link').href = mapsUrl;
    document.getElementById('gps-link-text').textContent = mapsUrl;
}

// Affiche la carte, le repère (déplaçable) et le cercle de précision
function showGPSMap(latNum, lngNum, accuracy, fit) {
    document.getElementById('gps-map-wrap').style.display = 'block';
    if (!_leafletMap) {
        _leafletMap = L.map('gps-leaflet-map', { zoomControl: true, attributionControl: false });
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(_leafletMap);
        // Un clic sur la carte place le repère à l'endroit exact
        _leafletMap.on('click', function(e) { moveGPSMarker(e.latlng.lat, e.latlng.lng); });
    }
    if (_leafletMarker) {
        _leafletMarker.setLatLng([latNum, lngNum]);
    } else {
        const icon = L.divIcon({
            html: '<div style="width:22px;height:22px;background:#25D366;border:3px solid #fff;border-radius:50%;box-shadow:0 0 0 3px rgba(37,211,102,0.4);cursor:grab;"></div>',
            iconSize: [22, 22], iconAnchor: [11, 11], className: ''
        });
        _leafletMarker = L.marker([latNum, lngNum], { icon: icon, draggable: true }).addTo(_leafletMap);
        _leafletMarker.bindPopup('<b>Livraison ici</b><br>Déplacez ce repère si besoin');
        _leafletMarker.on('dragend', function() {
            const p = _leafletMarker.getLatLng();
            moveGPSMarker(p.lat, p.lng);
        });
    }
    if (accuracy > 0) {
        if (_leafletCircle) {
            _leafletCircle.setLatLng([latNum, lngNum]);
            _leafletCircle.setRadius(accuracy);
        } else {
            _leafletCircle = L.circle([latNum, lngNum], { radius: accuracy, color: '#25D366', weight: 1, fillOpacity: 0.12 }).addTo(_leafletMap);
        }
    }
    if (fit) {
        if (_leafletCircle && accuracy > 0) _leafletMap.fitBounds(_leafletCircle.getBounds(), { maxZoom: 18 });
        else _leafletMap.setView([latNum, lngNum], 17);
    }
    _leafletMap.invalidateSize();
}

// Le client place lui-même le repère : c'est alors sa position qui fait foi
function moveGPSMarker(latNum, lngNum) {
    stopGPSWatch();
    if (_leafletMarker) _leafletMarker.setLatLng([latNum, lngNum]);
    if (_leafletCircle && _leafletMap) { _leafletMap.removeLayer(_leafletCircle); _leafletCircle = null; }
    applyGPSPosition(latNum, lngNum, 0, true);
    showGPSStatus('ok', '✅ Position placée sur la carte. C\'est ce point exact qui sera transmis.');
    const btn = document.getElementById('btn-gps');
    if (btn) {
        btn.innerHTML = '<i class="fas fa-check-circle" style="font-size:12px;color:#4ade80;"></i> Position capturée ✓';
        btn.style.borderColor = 'var(--primary)'; btn.style.color = '#4ade80';
        btn.classList.add('gps-ok'); btn.disabled = false;
    }
}

function gpsQuality(acc) {
    const a = Math.round(acc);
    if (acc <= 30)  return ['ok',   '✅ Position précise (±' + a + ' m). Vous pouvez encore déplacer le repère vert si besoin.'];
    if (acc <= 100) return ['info', '📍 Position correcte (±' + a + ' m). Pour plus d\'exactitude, déplacez le repère vert sur l\'emplacement de livraison.'];
    return ['info', '⚠️ Position approximative (±' + a + ' m). Touchez la carte ou déplacez le repère vert à l\'emplacement exact, ou réessayez en extérieur depuis un téléphone.'];
}

function gpsErrorMessage(err) {
    let msg = '❌ Impossible de récupérer la position.';
    if (err.code === 1) msg = '🔒 Permission refusée. Activez la localisation dans les réglages du navigateur.';
    if (err.code === 2) msg = '📡 Signal GPS indisponible. Vérifiez votre connexion.';
    if (err.code === 3) msg = '⏱ Délai dépassé. Réessayez en extérieur.';
    return msg;
}

function getGPSLocation() {
    const btn = document.getElementById('btn-gps');

    if (!navigator.geolocation) {
        showGPSStatus('error', '❌ Géolocalisation non supportée par ce navigateur.');
        return;
    }

    stopGPSWatch();
    btn.innerHTML = '<i class="fas fa-spinner fa-spin" style="font-size:12px;"></i> Localisation en cours…';
    btn.disabled = true;
    btn.style.borderColor = '#555';
    btn.style.color = '#aaa';
    showGPSStatus('info', '📡 Recherche du signal GPS… restez immobile quelques secondes.');

    let best = null;

    function resetOnError(msg) {
        stopGPSWatch();
        showGPSStatus('error', msg);
        btn.innerHTML = '<i class="fas fa-crosshairs" style="font-size:12px;"></i> Réessayer GPS';
        btn.style.borderColor = '#f87171';
        btn.style.color = '#f87171';
        btn.disabled = false;
    }

    function finish() {
        stopGPSWatch();
        if (!best || (_gpsCoords && _gpsCoords.manual)) return;
        btn.innerHTML = '<i class="fas fa-check-circle" style="font-size:12px;color:#4ade80;"></i> Position capturée ✓';
        btn.style.borderColor = 'var(--primary)';
        btn.style.color = '#4ade80';
        btn.classList.add('gps-ok');
        btn.disabled = false;
        const q = gpsQuality(best.accuracy);
        showGPSStatus(q[0], q[1]);
    }

    // On suit le GPS pendant quelques secondes et on garde la lecture la PLUS précise
    _gpsWatchId = navigator.geolocation.watchPosition(
        function(pos) {
            if (_gpsCoords && _gpsCoords.manual) return;
            const c = pos.coords;
            if (!best || c.accuracy < best.accuracy) {
                best = { lat: c.latitude, lng: c.longitude, accuracy: c.accuracy };
                const snap = best;
                applyGPSPosition(snap.lat, snap.lng, snap.accuracy, false);
                setTimeout(function() { showGPSMap(snap.lat, snap.lng, snap.accuracy, true); }, 100);
                showGPSStatus('info', '📡 Affinage de la position… précision actuelle ±' + Math.round(snap.accuracy) + ' m');
            }
            if (c.accuracy <= 20) finish();   // assez précis : on s'arrête
        },
        function(err) {
            if (best) { finish(); return; }
            resetOnError(gpsErrorMessage(err));
        },
        { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
    );

    // Au bout de 15 s on garde la meilleure lecture obtenue
    _gpsTimer = setTimeout(function() {
        if (best) finish();
        else resetOnError(gpsErrorMessage({ code: 3 }));
    }, 15000);
}

function showGPSStatus(type, msg) {
    const el = document.getElementById('gps-status');
    const colors = { ok: '#4ade80', error: '#f87171', info: 'var(--primary)' };
    el.style.display    = 'flex';
    el.style.color      = colors[type] || '#aaa';
    el.style.background = 'rgba(0,0,0,0.3)';
    el.style.border     = '1px solid ' + (colors[type] || '#333');
    el.textContent      = msg;
}

function closeQuoteModal() {
    document.getElementById('quote-modal').style.display = 'none';
    document.body.style.overflow = '';
    // Reset GPS
    stopGPSWatch();
    _gpsCoords = null;
    const mapWrap = document.getElementById('gps-map-wrap');
    if (mapWrap) mapWrap.style.display = 'none';
    if (_leafletMap) { _leafletMap.remove(); _leafletMap = null; _leafletMarker = null; _leafletCircle = null; }
    const coordsText = document.getElementById('gps-coords-text');
    if (coordsText) coordsText.textContent = '';
    const gpsStatus = document.getElementById('gps-status');
    if (gpsStatus) gpsStatus.style.display = 'none';
    const btn = document.getElementById('btn-gps');
    if (btn) {
        btn.innerHTML = '<i class="fas fa-crosshairs" style="font-size:12px;"></i> Localiser ma position GPS';
        btn.style.borderColor = '#333'; btn.style.color = '#fff';
        btn.classList.remove('gps-ok'); btn.disabled = false;
    }
    const addrEl = document.getElementById('qm-address');
    if (addrEl && addrEl.value.startsWith('GPS :')) addrEl.value = '';
}

function buildQuoteMessage() {
    const product      = document.getElementById('qm-product').textContent;
    const qty          = document.getElementById('qm-qty').value.trim()          || '[À préciser]';
    const trucks       = _truckCount;
    const totalTons    = _truckCount * _tonsPerTruck;
    const totalPrice   = _truckCount * _pricePerTruck;
    const name         = document.getElementById('qm-name').value.trim()         || '—';
    const phone        = document.getElementById('qm-phone').value.trim()        || '—';
    const delivMode    = _deliveryMode === 'livraison' ? '🚛 Livraison sur site' : '🏭 Retrait entrepôt';
    const city         = document.getElementById('qm-city').value.trim()         || '[À préciser]';
    const addrEl       = document.getElementById('qm-address');
    const addrVal      = addrEl.value.trim() || '—';
    const mapsUrl      = addrEl.dataset.mapsUrl || '';
    const address      = mapsUrl ? addrVal + '\n📌 Maps : ' + mapsUrl + (addrEl.dataset.gpsNote || '') : addrVal;
    const zone         = document.getElementById('qm-zone').value                || '[À définir]';
    let date;
    if (_dateMode === 'single') {
        date = document.getElementById('qm-date').value || '—';
    } else {
        const from = document.getElementById('qm-date-from').value || '—';
        const to   = document.getElementById('qm-date-to').value   || '—';
        date = (from === '—' && to === '—') ? '—' : 'Du ' + from + ' au ' + to;
    }
    const urgency      = document.getElementById('qm-urgency').value             || 'Standard';
    const instructions = document.getElementById('qm-instructions').value.trim() || '—';

    const text =
`👋 Bonjour *CARRIÈRE KACOU*,
Je souhaite recevoir un *devis professionnel*.

━━━━━━━━━━━━━━━━━━━━━
🛒 *COMMANDE*
━━━━━━━━━━━━━━━━━━━━━
📦 *Produit*      : ${product}
${_qtyMode === 'm3'
  ? `🚛 *Camions*      : ${trucks} camion(s)\n🔧 *Type camion*  : ${_tonsPerTruck} m³\n⚖️ *Volume*       : ${totalTons > 0 ? totalTons + ' m³' : '[À préciser]'}`
  : _qtyMode === 'mix'
  ? `🚛 *Camions 24 m³*: ${_mixCount24} camion(s)\n🚛 *Camions 20 m³*: ${_mixCount20} camion(s)\n⚖️ *Volume total* : ${(_mixCount24*24)+(_mixCount20*20)} m³`
  : `⚖️ *Quantité*     : ${_tonnesSaisies > 0 ? _tonnesSaisies + ' tonnes' : '[À préciser]'}\n🚛 *Estimation*   : ≈ ${Math.ceil(_tonnesSaisies / 14)} camion(s) (à confirmer)`}
👤 *Nom*          : ${name}
📞 *Téléphone*    : ${phone}

━━━━━━━━━━━━━━━━━━━━━
🚚 *DÉTAILS DE LIVRAISON*
━━━━━━━━━━━━━━━━━━━━━
🔄 *Mode*         : ${delivMode}
📍 *Commune*      : ${city}
🏠 *Adresse*      : ${address}
🗺️ *Zone*         : ${zone}
📅 *Date souh.*   : ${date}
⚡ *Urgence*      : ${urgency}
🤝 *Livraison*    : Conditions de livraison discutables

━━━━━━━━━━━━━━━━━━━━━
📝 *INSTRUCTIONS SPÉCIALES*
━━━━━━━━━━━━━━━━━━━━━
${instructions}

_Merci de me recontacter rapidement._ 🙏`;

    return { product, text };
}

// ── Google Sheets URLs ──
const GS_DEVIS_URL = 'VOTRE_NOUVELLE_URL_ICI';

// ── Validation du formulaire devis ──
function validateQuoteForm() {
    let valid = true;

    // Nom : obligatoire
    const nameEl  = document.getElementById('qm-name');
    const nameErr = document.getElementById('qm-name-error');
    if (!nameEl.value.trim()) {
        nameEl.style.borderColor  = '#f87171';
        nameErr.style.display     = 'block';
        valid = false;
    } else {
        nameEl.style.borderColor  = 'var(--primary)';
        nameErr.style.display     = 'none';
    }

    // Téléphone : obligatoire (8–15 chiffres)
    const phoneEl  = document.getElementById('qm-phone');
    const phoneErr = document.getElementById('qm-phone-error');
    const phoneVal = phoneEl.value.replace(/\D/g, '');
    if (phoneVal.length !== 10) {
        phoneEl.style.borderColor  = '#f87171';
        phoneErr.style.display     = 'block';
        valid = false;
    } else {
        phoneEl.style.borderColor  = 'var(--primary)';
        phoneErr.style.display     = 'none';
    }

    // Mode de livraison : obligatoire
    const delivErr = document.getElementById('qm-delivery-error');
    if (!_deliveryMode) {
        delivErr.style.display = 'block';
        valid = false;
    } else {
        delivErr.style.display = 'none';
    }

    // Commune : obligatoire
    const cityEl  = document.getElementById('qm-city');
    const cityErr = document.getElementById('qm-city-error');
    if (!cityEl.value.trim()) {
        cityEl.style.borderColor  = '#f87171';
        cityErr.style.display     = 'block';
        valid = false;
    } else {
        cityEl.style.borderColor  = 'var(--primary)';
        cityErr.style.display     = 'none';
    }

    // Zone / Distance : obligatoire
    const zoneEl  = document.getElementById('qm-zone');
    const zoneErr = document.getElementById('qm-zone-error');
    if (!zoneEl.value) {
        zoneEl.style.borderColor  = '#f87171';
        zoneErr.style.display     = 'block';
        valid = false;
    } else {
        zoneEl.style.borderColor  = 'var(--primary)';
        zoneErr.style.display     = 'none';
    }

    // Adresse : texte obligatoire — GPS optionnel
    const addressVal = (document.getElementById('qm-address').value || '').trim();
    const gpsErr = document.getElementById('qm-gps-error');
    if (!addressVal) {
        document.getElementById('qm-address').style.borderColor = '#f87171';
        gpsErr.style.display = 'block';
        gpsErr.innerHTML = '<i class="fas fa-exclamation-circle" style="margin-right:4px;"></i>Veuillez indiquer une adresse ou utiliser le bouton GPS.';
        valid = false;
    } else {
        document.getElementById('qm-address').style.borderColor = 'var(--primary)';
        gpsErr.style.display = 'none';
    }

    // Date de livraison : obligatoire
    const dateErr = document.getElementById('qm-date-error');
    let dateOk = false;
    if (_dateMode === 'single') {
        dateOk = !!document.getElementById('qm-date').value;
    } else {
        dateOk = !!(document.getElementById('qm-date-from').value && document.getElementById('qm-date-to').value);
    }
    if (!dateOk) {
        if (dateErr) dateErr.style.display = 'block';
        valid = false;
    } else {
        if (dateErr) dateErr.style.display = 'none';
    }

    // Quantité en mode mixte : au moins 1 camion sélectionné
    if (_qtyMode === 'mix') {
        const mixErr = document.getElementById('mix-error');
        if (_mixCount24 + _mixCount20 === 0) {
            if (mixErr) mixErr.style.display = 'block';
            valid = false;
        } else {
            if (mixErr) mixErr.style.display = 'none';
        }
    }

    // Quantité en tonnes : obligatoire si mode tonnes
    if (_qtyMode === 't') {
        const tonnesErr = document.getElementById('qm-tonnes-error');
        const tonnesInput = document.getElementById('qm-tonnes-input');
        if (!_tonnesSaisies || _tonnesSaisies <= 0) {
            if (tonnesInput) tonnesInput.style.borderColor = '#f87171';
            if (tonnesErr)   tonnesErr.style.display = 'block';
            valid = false;
        } else {
            if (tonnesInput) tonnesInput.style.borderColor = 'var(--primary)';
            if (tonnesErr)   tonnesErr.style.display = 'none';
        }
    }

    return valid;
}

function sendQuoteWhatsApp() {
    if (!validateQuoteForm()) return;
    const { text } = buildQuoteMessage();

    const product    = document.getElementById('qm-product').textContent;
    const trucks     = _truckCount;
    const totalTons  = _truckCount * _tonsPerTruck;
    const totalPrice = _truckCount * _pricePerTruck;
    const name       = document.getElementById('qm-name').value.trim()  || '—';
    const phone      = document.getElementById('qm-phone').value.trim() || '—';
    const city       = document.getElementById('qm-city').value.trim()  || '—';
    const zone       = document.getElementById('qm-zone').value         || '—';
    const urgency    = document.getElementById('qm-urgency').value      || 'Standard';
    const delivMode  = _deliveryMode === 'livraison' ? 'Livraison sur site' : 'Retrait entrepôt';

    const entry = {
        id:          'DEV-' + Date.now().toString().slice(-7),
        date:        new Date().toLocaleString('fr-FR'),
        produit:     product,
        camions:     trucks,
        type_camion: _qtyMode === 'm3' ? _tonsPerTruck + ' m³' : _qtyMode === 'mix' ? '24 m³ + 20 m³' : 'Saisie en tonnes',
        tonnage:     _qtyMode === 'm3' ? (totalTons > 0 ? totalTons + ' m³' : '—') : _qtyMode === 'mix' ? ((_mixCount24*24)+(_mixCount20*20)) + ' m³ (' + _mixCount24 + '×24 + ' + _mixCount20 + '×20)' : (_tonnesSaisies > 0 ? _tonnesSaisies + ' t' : '—'),
        tarif:       'Sur devis',
        nom:         name,
        telephone:   phone,
        commune:     city,
        zone:        zone,
        urgence:     urgency,
        mode:        delivMode,
        canal:       'WhatsApp'
    };

    // ── Envoi vers Google Sheets (silencieux si hors ligne) ──
    fetch(GS_DEVIS_URL, {
        method:  'POST',
        mode:    'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(entry)
    }).catch(() => {});

    const waPhone = '2250707996267';
    window.open('https://wa.me/' + waPhone + '?text=' + encodeURIComponent(text), '_blank');
    closeQuoteModal();
    showNotif('✅ WhatsApp ouvert avec votre demande de devis !');
}

function sendQuoteGmail() {
    if (!validateQuoteForm()) return;
    const { product, text } = buildQuoteMessage();

    const trucks     = _truckCount;
    const totalTons  = _truckCount * _tonsPerTruck;
    const totalPrice = _truckCount * _pricePerTruck;
    const name       = document.getElementById('qm-name').value.trim()  || '—';
    const phone      = document.getElementById('qm-phone').value.trim() || '—';
    const city       = document.getElementById('qm-city').value.trim()  || '—';
    const zone       = document.getElementById('qm-zone').value         || '—';
    const urgency    = document.getElementById('qm-urgency').value      || 'Standard';
    const delivMode  = _deliveryMode === 'livraison' ? 'Livraison sur site' : 'Retrait entrepôt';

    const entry = {
        id:          'DEV-' + Date.now().toString().slice(-7),
        date:        new Date().toLocaleString('fr-FR'),
        produit:     product,
        camions:     trucks,
        type_camion: _qtyMode === 'm3' ? _tonsPerTruck + ' m³' : _qtyMode === 'mix' ? '24 m³ + 20 m³' : 'Saisie en tonnes',
        tonnage:     _qtyMode === 'm3' ? (totalTons > 0 ? totalTons + ' m³' : '—') : _qtyMode === 'mix' ? ((_mixCount24*24)+(_mixCount20*20)) + ' m³ (' + _mixCount24 + '×24 + ' + _mixCount20 + '×20)' : (_tonnesSaisies > 0 ? _tonnesSaisies + ' t' : '—'),
        tarif:       'Sur devis',
        nom:         name,
        telephone:   phone,
        commune:     city,
        zone:        zone,
        urgence:     urgency,
        mode:        delivMode,
        canal:       'Gmail'
    };

    // ── Envoi vers Google Sheets (silencieux si hors ligne) ──
    fetch(GS_DEVIS_URL, {
        method:  'POST',
        mode:    'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(entry)
    }).catch(() => {});

    const to      = 'contact@carriere-kacou.com';
    const subject = 'Demande de devis — ' + product;
    window.open('https://mail.google.com/mail/?view=cm&to=' + encodeURIComponent(to) + '&su=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text), '_blank');
    closeQuoteModal();
    showNotif('✅ Gmail ouvert avec votre demande de devis !');
}


// ===== Barre de progression du scroll =====
// Scroll progress bar
(function(){
    var bar = document.getElementById('scroll-progress');
    if(!bar) return;
    window.addEventListener('scroll', function(){
        var pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        bar.style.width = Math.min(pct, 100) + '%';
    }, {passive:true});
})();

// ===============================================================
// SURBRILLANCE DU LIEN DE MENU DE LA PAGE ACTUELLE
// ===============================================================
(function(){
    let page = window.location.pathname.split('/').pop();
    if (page === '' || page === '/') page = 'index.html';
    document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
        const href = a.getAttribute('href');
        if (href === page) {
            a.style.color = 'var(--primary)';
        }
    });
})();

// ===============================================================
// COMMANDE RAPIDE — page d'accueil
// ===============================================================
function commandeRapideAccueil() {
    const select = document.getElementById('qc-produit');
    if (!select) return;
    const nomProduit = select.value;
    openQuoteModal(nomProduit, 0, 15);
}