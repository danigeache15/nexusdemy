// Terms, Privacy and Cookies, in English and Spanish, shown at /legal/<slug>.
// Keep both languages saying the same thing, and change "updated" when the text changes.
// The payment, attendance and refund rules come from the enrolment agreement in docs/contracts.
// Blocks: { h } heading, { p } paragraph, { list }.
import BRAND from "./brand";

const PHONE = "+57 319 207 0787";
const EMAIL = "hello@nexusdemy.com";

const LEGAL = {
  privacy: {
    updated: { en: "25 December 2026", es: "25 de diciembre de 2026" },
    en: {
      title: "Privacy",
      intro: "We collect very little: the testimonial you choose to send us, the messages you write to us and, if you're a student, what we need for your classes and your student account. We don't sell your data and we don't use it for advertising.",
      body: [
        { h: "Who is responsible for your data" },
        { p: `${BRAND.owner}, an independent teacher resident in Colombia who works under the name ${BRAND.name}. You can write to us at ${EMAIL} or on WhatsApp at ${PHONE} for any question about your data.` },
        { h: "What we collect and why" },
        { list: [
          "Testimonials: your name, how you know Daniela (if you tell us) and what you write. We use them to show your testimonial on this website. We do it because you gave your permission in the form.",
          "WhatsApp messages and emails: your phone number or email address, your name and what you write. We use them to answer you, book your free class and organise your classes. We need them to give you the service you ask for.",
          "Student details: if you join the program, the details in your enrolment agreement, such as your name, ID number, contact details and payments. We use them to teach you, charge for the classes and meet our legal duties.",
          "Student account: your email address, your name, your level and when you sign in. We use them to let you into the student area and show you the materials for your level. We need them to give you the service you ask for.",
          "Technical data: like every website, the services that make this one work receive your IP address and browser type. We rely on our legitimate interest in showing you the page and keeping it safe."
        ] },
        { p: "The level test runs only on your device. We don't receive your answers or your result." },
        { h: "Who else can see it" },
        { p: "Published testimonials are public, so anyone can read them. We also use these services, which may keep data outside your country, including in the United States:" },
        { list: [
          "Supabase, which stores the testimonials, the student accounts and the class materials on servers in the United States, under the standard contractual clauses approved by the European Commission.",
          "Vercel, which hosts this website and takes part in the EU–US Data Privacy Framework.",
          "Resend, which sends the emails with the code to enter the student area.",
          "Google Fonts, which sends the letters you see on the page.",
          "WhatsApp, only if you press a WhatsApp button."
        ] },
        { p: "We don't share your data with anyone else unless the law requires it." },
        { h: "How long we keep it" },
        { list: [
          "Testimonials: while they are on the website or waiting to be read. We delete yours when you ask.",
          "Messages: while we are talking about classes or you are a student. We delete them when you ask, unless the law requires us to keep something.",
          "Student account: while you are a student. We delete it when you ask.",
          "Payment and agreement records: for as long as the law requires."
        ] },
        { h: "Your rights" },
        { p: `You can ask to see, correct or delete your data, receive a copy, limit or object to how we use it, ask for proof of the permission you gave, or take that permission back at any time. Write to us at ${EMAIL} or on WhatsApp at ${PHONE}. It's free. We answer questions about your data within 10 working days, and requests to correct or delete it within 15 working days.` },
        { p: "If you're not happy with our answer, you can complain to the Colombian data protection authority, the Superintendencia de Industria y Comercio (sic.gov.co), or to the one in your country." },
        { h: "If you're under 18" },
        { p: "Please ask your mother, father or guardian before you send us a testimonial or any personal details." },
        { h: "Changes" },
        { p: "This policy applies from the date at the top. If we change something important, we'll update this page before the change applies." }
      ]
    },
    es: {
      title: "Privacidad",
      intro: "Recogemos muy pocos datos: el testimonio que decides enviarnos, los mensajes que nos escribes y, si eres estudiante, lo necesario para tus clases y tu cuenta de estudiante. No vendemos tus datos ni los usamos para publicidad.",
      body: [
        { h: "Quién es responsable de tus datos" },
        { p: `${BRAND.owner}, docente independiente con residencia en Colombia, que trabaja con el nombre ${BRAND.name}. Para cualquier pregunta sobre tus datos puedes escribirnos a ${EMAIL} o por WhatsApp al ${PHONE}.` },
        { h: "Qué recogemos y para qué" },
        { list: [
          "Testimonios: tu nombre, de dónde conoces a Daniela (si nos lo cuentas) y lo que escribes. Los usamos para mostrar tu testimonio en esta página web. Lo hacemos porque diste tu autorización en el formulario.",
          "Mensajes de WhatsApp y correos: tu número de teléfono o tu correo electrónico, tu nombre y lo que escribes. Los usamos para responderte, reservar tu clase gratis y organizar tus clases. Los necesitamos para darte el servicio que pides.",
          "Datos de estudiantes: si entras al programa, los datos de tu acuerdo de inscripción, como tu nombre, documento de identidad, contacto y pagos. Los usamos para darte las clases, cobrarlas y cumplir con la ley.",
          "Cuenta de estudiante: tu correo electrónico, tu nombre, tu nivel y cuándo entras. Los usamos para darte acceso al área de estudiantes y mostrarte los materiales de tu nivel. Los necesitamos para darte el servicio que pides.",
          "Datos técnicos: como en cualquier página web, los servicios que hacen funcionar esta reciben tu dirección IP y tu tipo de navegador. Nos basamos en nuestro interés legítimo en mostrarte la página y mantenerla segura."
        ] },
        { p: "El test de nivel funciona solo en tu dispositivo. No recibimos tus respuestas ni tu resultado." },
        { h: "Quién más puede verlos" },
        { p: "Los testimonios publicados son públicos, así que cualquier persona puede leerlos. También usamos estos servicios, que pueden guardar datos fuera de tu país, incluso en Estados Unidos:" },
        { list: [
          "Supabase, que guarda los testimonios, las cuentas de estudiantes y los materiales de clase en servidores de Estados Unidos, con las cláusulas contractuales tipo aprobadas por la Comisión Europea.",
          "Vercel, que aloja esta página web y participa en el Marco de Privacidad de Datos UE-EE. UU.",
          "Resend, que envía los correos con el código para entrar al área de estudiantes.",
          "Google Fonts, que envía las letras que ves en la página.",
          "WhatsApp, solo si pulsas un botón de WhatsApp."
        ] },
        { p: "No compartimos tus datos con nadie más, salvo que la ley nos obligue." },
        { h: "Cuánto tiempo los guardamos" },
        { list: [
          "Testimonios: mientras estén en la página o pendientes de lectura. Borramos el tuyo cuando lo pidas.",
          "Mensajes: mientras hablamos sobre las clases o eres estudiante. Los borramos cuando lo pidas, salvo que la ley nos obligue a conservar algo.",
          "Cuenta de estudiante: mientras seas estudiante. La borramos cuando lo pidas.",
          "Registros de pagos y acuerdos: el tiempo que exija la ley."
        ] },
        { h: "Tus derechos" },
        { p: `Puedes pedir ver, corregir o borrar tus datos, recibir una copia, limitar su uso u oponerte a él, pedir prueba de la autorización que diste o retirarla en cualquier momento. Escríbenos a ${EMAIL} o por WhatsApp al ${PHONE}. Es gratis. Respondemos las consultas sobre tus datos en un máximo de 10 días hábiles, y las solicitudes para corregirlos o borrarlos en un máximo de 15 días hábiles.` },
        { p: "Si no te convence nuestra respuesta, puedes reclamar ante la Superintendencia de Industria y Comercio de Colombia (sic.gov.co) o ante la autoridad de tu país." },
        { h: "Si eres menor de 18 años" },
        { p: "Pide permiso a tu madre, padre o tutor antes de enviarnos un testimonio o cualquier dato personal." },
        { h: "Cambios" },
        { p: "Esta política se aplica desde la fecha que aparece arriba. Si cambiamos algo importante, actualizaremos esta página antes de que el cambio se aplique." }
      ]
    }
  },

  terms: {
    updated: { en: "26 December 2026", es: "26 de diciembre de 2026" },
    en: {
      title: "Terms",
      intro: "The rules for using this website and joining the Speak Up Program, in plain words. Before your first paid level, you'll receive an enrolment agreement with your price and dates. If something there is different from this page, the agreement applies.",
      body: [
        { h: "Who we are" },
        { p: `${BRAND.name} is the name under which ${BRAND.owner}, an independent teacher resident in Colombia, gives online English classes. It is not a company or a registered educational institution. You can contact us at ${EMAIL} or on WhatsApp at ${PHONE}.` },
        { h: "The free class" },
        { p: "Your first class is free. You don't need a card, and you don't have to join afterwards." },
        { h: "The program" },
        { p: "The Speak Up Program has three levels that are taken in order. Classes are live, online and in groups of 5 students at most. The Program page describes the content, the length and the packages." },
        { h: "Payment" },
        { list: [
          "You pay level by level. Levels 1 and 2 are one payment each, and Level 3 can be paid in two. Your enrolment agreement shows the amounts, in US dollars, and the dates.",
          "Classes start when we have received the payment due before the level and confirmed it in writing.",
          "The second Level 3 payment is due in the third week of the level. If it's late, you can't continue in the classes until you pay it. After that, we agree with you how to catch up on the classes you missed.",
          "The student pays any bank, payment platform or currency exchange fees."
        ] },
        { h: "Missed classes" },
        { list: [
          "Group classes take place even if you can't come. We don't repeat or refund them, but we share the class material when there is any.",
          "You can move an individual session once if you tell us at least 24 hours before.",
          "If we have to cancel a class, we give it on another day within the same level."
        ] },
        { h: "Cancelling and refunds" },
        { list: [
          "In the first 14 days after you sign: you can change your mind without giving a reason. Write to us and we return everything you paid. If you ticked the box in the agreement to start classes in those days, you only pay for the ones already given.",
          "After those 14 days, before the first class of a level: we return what you paid, less transfer fees.",
          "After those 14 days, once the level has started: there are no refunds, unless we can't give the level. In that case we return the part for the classes that weren't given."
        ] },
        { p: "If the law in your country gives you more rights than this, the law applies." },
        { h: "What we expect from everyone" },
        { list: [
          "Be on time and treat the teacher and the group with respect.",
          "Don't record classes without permission.",
          "Don't share class links or materials with other people."
        ] },
        { h: "Results" },
        { p: "We work to give you good classes, but we can't promise a result such as an exam score, a job or a visa. The level test on this website is only an estimate. Our courses don't lead to an official qualification, and a certificate of participation isn't one." },
        { h: "Using this website" },
        { p: "You can read and share the free lessons for your own learning. Please don't copy or sell them. The texts, the logo and the class materials belong to Nexusdemy." },
        { p: "If you send a testimonial, it must be true and written by you. We decide which ones we publish, and we don't change what you say. You can ask us to remove yours at any time." },
        { h: "If you're under 18" },
        { p: "Your mother, father or guardian must also sign the enrolment agreement." },
        { h: "If we disagree" },
        { p: "Write to us first, and we'll try to solve it together within 30 days. These terms follow the laws of Colombia, but you keep all the consumer rights that the law of your country gives you." }
      ]
    },
    es: {
      title: "Términos",
      intro: "Las reglas para usar esta página web y entrar al Speak Up Program, en palabras sencillas. Antes de tu primer nivel de pago recibirás un acuerdo de inscripción con tu precio y tus fechas. Si algo allí es diferente de esta página, vale lo que dice el acuerdo.",
      body: [
        { h: "Quiénes somos" },
        { p: `${BRAND.name} es el nombre con el que ${BRAND.owner}, docente independiente con residencia en Colombia, da clases de inglés en línea. No es una sociedad ni una institución educativa registrada. Puedes escribirnos a ${EMAIL} o por WhatsApp al ${PHONE}.` },
        { h: "La clase gratis" },
        { p: "Tu primera clase es gratis. No necesitas tarjeta y no tienes que inscribirte después." },
        { h: "El programa" },
        { p: "El Speak Up Program tiene tres niveles que se cursan en orden. Las clases son en vivo, en línea y en grupos de máximo 5 estudiantes. La página del programa describe el contenido, la duración y los paquetes." },
        { h: "Pagos" },
        { list: [
          "Pagas nivel por nivel. Los niveles 1 y 2 se pagan en un solo pago cada uno y el Nivel 3 se puede pagar en dos. Tu acuerdo de inscripción indica los valores, en dólares estadounidenses, y las fechas.",
          "Las clases empiezan cuando recibimos el pago previsto antes del nivel y lo confirmamos por escrito.",
          "El segundo pago del Nivel 3 se hace en la tercera semana del nivel. Si se retrasa, no puedes seguir en las clases hasta que lo pagues. Después, acordamos contigo cómo ponerte al día con las clases que perdiste.",
          "Las comisiones del banco, de la plataforma de pago o del cambio de moneda corren por cuenta de la persona estudiante."
        ] },
        { h: "Clases perdidas" },
        { list: [
          "Las clases grupales se dan aunque no puedas asistir. No se repiten ni se reembolsan, pero compartimos el material de la clase cuando lo haya.",
          "Puedes cambiar una sesión individual una vez si avisas con al menos 24 horas.",
          "Si tenemos que cancelar una clase, la damos otro día dentro del mismo nivel."
        ] },
        { h: "Cancelaciones y reembolsos" },
        { list: [
          "En los primeros 14 días después de firmar: puedes cambiar de opinión sin dar un motivo. Escríbenos y te devolvemos todo lo que pagaste. Si marcaste la casilla del acuerdo para empezar las clases en esos días, solo pagas las que ya se dieron.",
          "Después de esos 14 días, antes de la primera clase de un nivel: te devolvemos lo que pagaste, menos las comisiones de transferencia.",
          "Después de esos 14 días, con el nivel ya empezado: no hay reembolsos, salvo que no podamos dar el nivel. En ese caso devolvemos la parte de las clases que no se dieron."
        ] },
        { p: "Si la ley de tu país te da más derechos que esto, se aplica la ley." },
        { h: "Lo que esperamos de todas las personas" },
        { list: [
          "Llega a tiempo y trata con respeto a la profesora y al grupo.",
          "No grabes las clases sin permiso.",
          "No compartas los enlaces ni los materiales de las clases con otras personas."
        ] },
        { h: "Resultados" },
        { p: "Trabajamos para darte buenas clases, pero no podemos prometer un resultado, como un puntaje en un examen, un empleo o una visa. El test de nivel de esta página es solo una estimación. Son enseñanzas que no conducen a la obtención de un título con valor oficial, y la constancia de participación no es un título oficial." },
        { h: "Uso de esta página web" },
        { p: "Puedes leer y compartir las lecciones gratuitas para tu propio aprendizaje. Por favor, no las copies ni las vendas. Los textos, el logo y los materiales de clase pertenecen a Nexusdemy." },
        { p: "Si envías un testimonio, debe ser verdadero y escrito por ti. Decidimos cuáles publicamos y no cambiamos lo que dices. Puedes pedirnos que quitemos el tuyo en cualquier momento." },
        { h: "Si eres menor de 18 años" },
        { p: "Tu madre, padre o tutor también debe firmar el acuerdo de inscripción." },
        { h: "Si no estamos de acuerdo" },
        { p: "Escríbenos primero e intentaremos resolverlo juntos en un máximo de 30 días. Estos términos siguen las leyes de Colombia, pero conservas todos los derechos como consumidor que te da la ley de tu país." }
      ]
    }
  },

  cookies: {
    updated: { en: "25 December 2026", es: "25 de diciembre de 2026" },
    en: {
      title: "Cookies",
      intro: "This website doesn't use cookies. That's why you don't see a cookie banner.",
      body: [
        { h: "What that means" },
        { p: "Cookies are small files that a website saves on your device. We don't save any, and we don't use visitor tracking or advertising tools." },
        { h: "If you're a student" },
        { p: "When you sign in to the student area, your browser saves a small record in its local storage, so you don't have to sign in every time. It isn't a cookie, we use it only for this, and it's deleted when you sign out." },
        { h: "Other services" },
        { p: "The page loads its letters from Google Fonts and its testimonials from Supabase. They receive your IP address to send you the content, but they don't save cookies on your device when you visit us." },
        { p: "If you press a WhatsApp button, you leave this website, and WhatsApp's own rules apply there." },
        { h: "If this changes" },
        { p: "If we ever need cookies that aren't essential, we'll explain them here and ask for your permission first." }
      ]
    },
    es: {
      title: "Cookies",
      intro: "Esta página web no usa cookies. Por eso no ves un aviso de cookies.",
      body: [
        { h: "Qué significa" },
        { p: "Las cookies son archivos pequeños que una página web guarda en tu dispositivo. Nosotros no guardamos ninguna, y no usamos herramientas de seguimiento ni de publicidad." },
        { h: "Si eres estudiante" },
        { p: "Cuando entras al área de estudiantes, tu navegador guarda un pequeño registro en su almacenamiento local para que no tengas que identificarte cada vez. No es una cookie, lo usamos solo para esto y se borra cuando cierras sesión." },
        { h: "Otros servicios" },
        { p: "La página carga las letras desde Google Fonts y los testimonios desde Supabase. Estos servicios reciben tu dirección IP para enviarte el contenido, pero no guardan cookies en tu dispositivo cuando nos visitas." },
        { p: "Si pulsas un botón de WhatsApp, sales de esta página web y allí se aplican las reglas de WhatsApp." },
        { h: "Si esto cambia" },
        { p: "Si algún día necesitamos cookies que no sean esenciales, las explicaremos aquí y te pediremos permiso antes." }
      ]
    }
  }
};

export default LEGAL;
