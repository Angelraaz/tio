import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';

import experienciaData from './data/experiencia.json';
import formacionData from './data/formacion.json';
import habilidadesData from './data/habilidades.json';
import perfilData from './data/perfil.json';
import proyectosData from './data/proyectos.json';

import type {
  Experiencia,
  FormacionItem,
  Habilidad,
  PerfilIngeniero,
  Proyecto,
} from './types/portfolio';

export default function App() {
  const perfil = perfilData as PerfilIngeniero;
  const proyectos = proyectosData as Proyecto[];
  const experiencias = experienciaData as Experiencia[];
  const formacion = formacionData as FormacionItem[];
  const habilidades = habilidadesData as Habilidad[];

  return (
    <div className="min-h-screen bg-[#0B0F14] text-[#F1F5F9] flex flex-col">
      <Navbar brandName={perfil.nombreCorto} />

      <main className="flex-1">
        <Hero perfil={perfil} />
        <ProjectsSection proyectos={proyectos} perfil={perfil} />
        <ExperienceSection experiencias={experiencias} formacion={formacion} />
        <SkillsSection habilidades={habilidades} />
        <ContactSection perfil={perfil} />
      </main>

      <Footer perfil={perfil} />
    </div>
  );
}
