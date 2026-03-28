import type { ContactFaqSection } from "@/components/contact/types";

export const contactFaq: ContactFaqSection = {
  eyebrow: "Dudas habituales",
  title: "Preguntas frecuentes",
  items: [
    {
      id: 1,
      question: "¿Qué ocurre en el primer contacto?",
      answer:
        "Es una conversación exploratoria: entiendo tu contexto, quiénes intervienen y qué buscas, respondo tus dudas sobre metodología y plazos, y vemos juntos si te conviene una propuesta formal.",
    },
    {
      id: 2,
      question: "¿Cuánto duran talleres y sesiones?",
      answer:
        "Depende del diseño: los talleres suelen ir de mediodía a jornada completa; el acompañamiento a equipos o liderazgo se acuerda en bloques recurrentes (p. ej. quincenales). Lo concretamos contigo en la propuesta.",
    },
    {
      id: 3,
      question: "¿Cómo se factura?",
      answer:
        "Trabajo con presupuestos cerrados por proyecto o honorarios por jornada, según alcance. Te entrego documentación adecuada para la contabilidad de la empresa; los detalles los acordamos por escrito antes de iniciar.",
    },
    {
      id: 4,
      question: "¿Qué confidencialidad hay en entornos laborales?",
      answer:
        "Los contenidos individuales de entrevistas o grupos focales no se exponen con identificación sin consentimiento; los informes priorizan patrones y recomendaciones. Las excepciones legales o de seguridad se revisan al inicio del encargo.",
    },
  ],
};
