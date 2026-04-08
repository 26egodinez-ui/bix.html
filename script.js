const translations = {
  en: {
    common: {
      nav: { home: 'Home', menu: 'Menu', gallery: 'Gallery', contact: 'Contact' }
    },
    home: {
      hero: {
        subtitle: 'Authentic Mexican street food',
        title: 'Fresh Huaraches, handmade tortillas, familia sabor.',
        description: 'Savor a signature Garden Grove experience with masa pressed daily, family recipes, and bright mercado flavors.',
        orderButton: 'Order Online',
        viewMenu: 'View Menu'
      },
      story: {
        subtitle: 'Family-owned since day one',
        title: 'A modern mercado with old-school heart.',
        description: 'King Huarache brings the warmth of a Garden Grove taquería into every handmade corn tortilla, grilled topping, and salsa splash.',
        card1: { title: 'Handmade Tortillas', description: 'Fresh masa pressed every morning for chewy, authentic huaraches and tacos.' },
        card2: { title: 'Family Roots', description: 'Garden Grove heritage with recipes passed down through generations.' },
        card3: { title: 'Bold Mercado Vibes', description: 'Warm terracotta, avocado green, and bright maize create a modern Mexican atmosphere.' }
      }
    },
    menu: {
      hero: {
        subtitle: 'Crafted plates with mercado style',
        title: 'Our favorites from masa to caldos.',
        description: 'Enjoy bold textures, fresh salsa, and spice-forward comfort in every bite.'
      },
      items: {
        huarache: { title: 'The Huarache Combo', description: 'Long handmade masa base layered with beans, your choice of grilled meat, queso fresco, crema, and fresh cilantro.' },
        california: { title: 'California Burrito', description: 'Steak, crispy fries, guacamole, and beans wrapped in a soft tortilla for the ultimate SoCal classic.' },
        adobada: { title: 'Adobada California Burrito', description: 'Spicy marinated pork, sweet pineapple, rice, beans, and salsa fresca wrapped for a bright, savory bite.' },
        menudo: { title: 'Menudo', description: 'Traditional beef tripe caldo simmered with hominy, chiles, and lime for a satisfying bowl of warmth.' },
        pozole: { title: 'Pozole', description: 'Rich, savory red pozole with tender pork, hominy, cabbage, radishes, and lime for a classic Mexican soup.' }
      }
    },
    gallery: {
      hero: {
        subtitle: 'Vibrant street food energy',
        title: 'A chido visual feast of flavor.',
        description: 'Explore vivid images of huaraches, the salsa bar, and our casual mercado atmosphere.'
      }
    },
    contact: {
      hero: {
        subtitle: 'Find us in the heart of Garden Grove',
        title: 'Visit King Huarache today.',
        description: 'Click to call, browse our hours, or get directions to 12931 Nelson St.'
      },
      info: {
        title: 'Contact & Hours',
        addressLabel: 'Address:',
        address: '12931 Nelson St, Garden Grove, CA',
        phoneLabel: 'Phone:',
        hoursTitle: 'Hours:',
        hours: { mon: 'Mon–Sat 10:30 AM – 7:00 PM', wed: 'Wed until 6:00 PM', sun: 'Sunday Closed' }
      }
    }
  },
  es: {
    common: {
      nav: { home: 'Inicio', menu: 'Menú', gallery: 'Galería', contact: 'Contacto' }
    },
    home: {
      hero: {
        subtitle: 'Auténtica comida callejera mexicana',
        title: 'Huaraches frescos, tortillas hechas a mano, sabor de familia.',
        description: 'Disfruta una experiencia única en Garden Grove con masa fresca, recetas familiares y sabores vivos de mercado.',
        orderButton: 'Pedir en línea',
        viewMenu: 'Ver Menú'
      },
      story: {
        subtitle: 'Propiedad familiar desde siempre',
        title: 'Un mercado moderno con corazón antiguo.',
        description: 'King Huarache trae la calidez de una taquería de Garden Grove en cada tortilla, topping y salsa.',
        card1: { title: 'Tortillas Hechas a Mano', description: 'Masa fresca prensada cada mañana para huaraches y tacos auténticos y suaves.' },
        card2: { title: 'Raíces Familiares', description: 'Herencia de Garden Grove con recetas que pasan de generación en generación.' },
        card3: { title: 'Vibras de Mercado', description: 'Terracota, verde aguacate y amarillo maíz crean una atmósfera moderna mexicana.' }
      }
    },
    menu: {
      hero: {
        subtitle: 'Platos artesanales con estilo de mercado',
        title: 'Nuestros favoritos desde la masa hasta los caldos.',
        description: 'Disfruta texturas audaces, salsa fresca y confort picante en cada bocado.'
      },
      items: {
        huarache: { title: 'El Combo Huarache', description: 'Base larga de masa hecha a mano con frijoles, carne a elegir, queso fresco, crema y cilantro fresco.' },
        california: { title: 'California Burrito', description: 'Carne de res, papas fritas, guacamole y frijoles envueltos en una tortilla suave para el clásico SoCal.' },
        adobada: { title: 'California Burrito Adobada', description: 'Cerdo adobado picante con piña, arroz, frijoles y salsa fresca envueltos para un bocado sabroso.' },
        menudo: { title: 'Menudo', description: 'Caldo tradicional de panza con maíz, chiles y lima para un tazón reconfortante.' },
        pozole: { title: 'Pozole', description: 'Pozole rojo rico y sabroso con cerdo tierno, maíz, repollo, rábanos y lima.' }
      }
    },
    gallery: {
      hero: {
        subtitle: 'Energía vibrante de comida callejera',
        title: 'Un festín visual chido y lleno de sabor.',
        description: 'Explora imágenes vibrantes de huaraches, la barra de salsas y nuestra atmósfera casual de mercado.'
      }
    },
    contact: {
      hero: {
        subtitle: 'Encuéntranos en el corazón de Garden Grove',
        title: 'Visita King Huarache hoy.',
        description: 'Haz clic para llamar, consulta horarios u obtén indicaciones en 12931 Nelson St.'
      },
      info: {
        title: 'Contacto y Horarios',
        addressLabel: 'Dirección:',
        address: '12931 Nelson St, Garden Grove, CA',
        phoneLabel: 'Teléfono:',
        hoursTitle: 'Horario:',
        hours: { mon: 'Lun–Sáb 10:30 AM – 7:00 PM', wed: 'Mié hasta 6:00 PM', sun: 'Domingo Cerrado' }
      }
    }
  }
};

function setLanguage(locale) {
  const allKeys = document.querySelectorAll('[data-i18n]');
  allKeys.forEach((element) => {
    const key = element.dataset.i18n;
    const value = key.split('.').reduce((obj, segment) => {
      return obj?.[segment];
    }, translations[locale]);
    if (value) {
      element.innerHTML = value;
    }
  });

  const langLabel = document.getElementById('langLabel');
  const toggleLang = document.getElementById('toggleLang');
  if (langLabel && toggleLang) {
    langLabel.textContent = locale.toUpperCase();
    toggleLang.textContent = locale === 'en' ? 'ES' : 'EN';
  }

  if (document.body.dataset.page === 'contact') {
    const info = translations[locale].contact.info;
    document.querySelectorAll('[data-i18n="contact.info.hours.mon"]').forEach(el => el.textContent = info.hours.mon);
    document.querySelectorAll('[data-i18n="contact.info.hours.wed"]').forEach(el => el.textContent = info.hours.wed);
    document.querySelectorAll('[data-i18n="contact.info.hours.sun"]').forEach(el => el.textContent = info.hours.sun);
  }

  localStorage.setItem('kh-lang', locale);
}

function initLanguageSwitch() {
  const savedLang = localStorage.getItem('kh-lang') || 'en';
  setLanguage(savedLang);

  const toggleLang = document.getElementById('toggleLang');
  if (toggleLang) {
    toggleLang.addEventListener('click', () => {
      const nextLang = localStorage.getItem('kh-lang') === 'en' ? 'es' : 'en';
      setLanguage(nextLang);
    });
  }
}

document.addEventListener('DOMContentLoaded', initLanguageSwitch);
