"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="compact"
        sizing="large"
        background="fluid"
        cardStyle="gradient-bordered"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Sobre",
          id: "about",
        },
        {
          name: "Depoimentos",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
      ]}
      brandName="Eduardo Psicoterapia"
      button={{
        text: "Agendar",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "plain",
      }}
      title="Psicoterapia que vai além de ouvir — evolua"
      description="Um espaço seguro, acolhedor e estratégico para transformar sua relação com emoções, decisões e sua própria história. Você será realmente compreendido e orientado para mudanças concretas."
      buttons={[
        {
          text: "Agendar primeira sessão",
          href: "#contact",
        },
        {
          text: "Conversar pelo WhatsApp",
          href: "https://wa.me/number",
        },
      ]}
      carouselItems={[
        {
          id: "c1",
          imageSrc: "http://img.b2bpic.net/free-photo/teen-girl-confidential-therapy-session-discussing-personal-challenges_482257-124820.jpg",
          imageAlt: "Ambiente acolhedor",
        },
        {
          id: "c2",
          imageSrc: "http://img.b2bpic.net/free-photo/doctor-performing-medical-checkup-patient_23-2151196664.jpg",
          imageAlt: "Sessão de terapia",
        },
        {
          id: "c3",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-businesswoman-outdoors-city_23-2148767036.jpg",
          imageAlt: "Clareza mental",
        },
        {
          id: "c4",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-with-messy-bun-working-from-home_23-2149488995.jpg",
          imageAlt: "Escritório",
        },
        {
          id: "c5",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-holding-notebook_23-2148928846.jpg",
          imageAlt: "Evolução pessoal",
        },
        {
          id: "c6",
          imageSrc: "http://img.b2bpic.net/free-photo/desk-arrangement-with-monitor-plant_23-2149155738.jpg",
          imageAlt: "Bem-estar",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="Sobre Eduardo"
      title="Terapia estratégica para resultados reais"
      description="Não acredito em modelos genéricos. Meu trabalho é focado em transformar padrões repetitivos em liberdade emocional através de um processo de escuta ativa e direcionamento prático."
      subdescription="Sem julgamentos, no seu ritmo, com foco no que realmente importa para a sua vida hoje."
      icon={Sparkles}
      imageSrc="http://img.b2bpic.net/free-photo/girl-relaxing-with-book-home_329181-1159.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Ana S.",
          role: "Executiva",
          testimonial: "O Eduardo me ajudou a sair do ciclo de ansiedade em apenas algumas sessões. Mudou minha vida.",
          imageSrc: "http://img.b2bpic.net/free-photo/pensive-thoughtful-young-woman-looking-through-window-arms-crossed-indoors_1163-4227.jpg",
        },
        {
          id: "2",
          name: "Bruno M.",
          role: "Empreendedor",
          testimonial: "Finalmente encontrei alguém que não apenas ouve, mas me orienta com ferramentas práticas.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-nature_23-2149615167.jpg?_wi=1",
        },
        {
          id: "3",
          name: "Carla P.",
          role: "Designer",
          testimonial: "A clareza que conquistei nas minhas tomadas de decisão foi surpreendente. Recomendo muito.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-businesswoman-celebrating-major-project-milestone_482257-123650.jpg",
        },
        {
          id: "4",
          name: "Daniel F.",
          role: "Engenheiro",
          testimonial: "Um ambiente seguro, sem julgamentos e com foco em resultados concretos. Excelente profissional.",
          imageSrc: "http://img.b2bpic.net/free-photo/expressive-middle-aged-woman-posing_344912-2715.jpg",
        },
        {
          id: "5",
          name: "Mariana L.",
          role: "Psicóloga",
          testimonial: "A abordagem estratégica do Eduardo é renovadora. Sinto-me muito mais capaz de lidar com meus desafios diários.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-nature_23-2149615167.jpg?_wi=2",
        },
      ]}
      title="Transformações reais"
      description="Veja como a terapia ajudou pessoas a recuperarem o controle e a clareza."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "Como funcionam as sessões?",
          content: "Sessões semanais ou quinzenais com foco em metas terapêuticas claras.",
        },
        {
          id: "2",
          title: "Quanto tempo dura o processo?",
          content: "Cada jornada é única, mas trabalhamos com progressos mensuráveis desde o início.",
        },
        {
          id: "3",
          title: "Atende convênio?",
          content: "Trabalho exclusivamente com atendimento particular com emissão de recibo para reembolso.",
        },
      ]}
      sideTitle="Dúvidas Frequentes"
      sideDescription="Tire suas dúvidas sobre o processo terapêutico."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Agendamento"
      title="Pronto para evoluir?"
      description="Dê o primeiro passo para uma vida com mais clareza e propósito. Agende sua sessão agora."
      buttons={[
        {
          text: "Agendar no WhatsApp",
          href: "https://wa.me/number",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Navegação",
          items: [
            {
              label: "Sobre",
              href: "#about",
            },
            {
              label: "Depoimentos",
              href: "#testimonials",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
        {
          title: "Contato",
          items: [
            {
              label: "WhatsApp",
              href: "#",
            },
            {
              label: "Email",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Eduardo Psicoterapia"
      bottomRightText="CRP 00/00000"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
