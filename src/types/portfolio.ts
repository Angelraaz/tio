export type NivelHabilidad = 'Básico' | 'Intermedio' | 'Avanzado' | 'Nativo';

export interface PerfilIngeniero {
  nombreCorto: string;
  nombreCompleto: string;
  titulo: string;
  subtituloEspecialidad: string;
  civ: string;
  email: string;
  telefono?: string;
  ubicacion: string;
  resumen: string;
  linkedinUrl: string;
  githubUrl: string;
  cvPdfUrl: string;
  fotoUrl?: string;
  metricas: Array<{
    valor: string;
    etiqueta: string;
    detalle: string;
  }>;
  areasEnfoque: Array<{
    titulo: string;
    codigo: string;
    descripcion: string;
  }>;
}

export interface Proyecto {
  id: string;
  titulo: string;
  ubicacion: string;
  anio: number;
  categoria?: string;
  descripcion_corta: string;
  descripcion_larga?: string;
  imagen_url?: string;
  etiquetas: string[];
  rol?: string;
  resultados?: string;
  normativas?: string[];
  documento_url?: string;
  documento_titulo?: string;
  solo_lectura?: boolean;
  orden: number;
}

export interface Experiencia {
  id: string;
  cargo: string;
  empresa: string;
  ubicacion: string;
  periodo_inicio: string;
  periodo_fin: string;
  descripcion: string;
  logros: string[];
  orden: number;
}

export interface FormacionItem {
  id: string;
  titulo: string;
  institucion: string;
  anio: string;
  tipo: 'Título Universitario' | 'Especialización' | 'Diplomado' | 'Certificación Técnica';
  detalle?: string;
  orden: number;
}

export interface Habilidad {
  id: string;
  categoria: 'Diseño Estructural' | 'Software' | 'Normativas' | 'Idiomas' | 'Liderazgo y Gestión';
  nombre: string;
  nivel: NivelHabilidad;
  orden: number;
}
