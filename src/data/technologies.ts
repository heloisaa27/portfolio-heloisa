import { FaBrain, FaJava } from 'react-icons/fa'
import {
  FiBarChart2,
  FiCheckCircle,
  FiCode,
  FiCpu,
  FiDatabase,
  FiFileText,
  FiLayers,
  FiLayout,
  FiMonitor,
  FiShield,
} from 'react-icons/fi'
import {
  SiCss,
  SiCypress,
  SiDjango,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiGooglecolab,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiSpringboot,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import type { TechnologyGroup } from '../types/portfolio'

export const technologyGroups: TechnologyGroup[] = [
  {
    id: 'web',
    title: 'Desenvolvimento Web',
    description: 'Base visual e interativa para construir interfaces modernas.',
    technologies: [
      {
        id: 'html',
        name: 'HTML',
        icon: SiHtml5,
      },
      {
        id: 'css',
        name: 'CSS',
        icon: SiCss,
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        icon: SiJavascript,
      },
      {
        id: 'react',
        name: 'React',
        icon: SiReact,
      },
      {
        id: 'vite',
        name: 'Vite',
        icon: SiVite,
      },
      {
        id: 'typescript',
        name: 'TypeScript',
        icon: SiTypescript,
        statusKey: 'learning',
      },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        icon: SiTailwindcss,
        statusKey: 'learning',
      },
    ],
  },
  {
    id: 'backendApis',
    title: 'Backend e APIs',
    description: 'Tecnologias para serviços, integrações e regras de negócio.',
    technologies: [
      {
        id: 'node',
        name: 'Node.js',
        icon: SiNodedotjs,
      },
      {
        id: 'express',
        name: 'Express',
        icon: SiExpress,
      },
      {
        id: 'python',
        name: 'Python',
        icon: SiPython,
      },
      {
        id: 'django',
        name: 'Django',
        icon: SiDjango,
      },
      {
        id: 'djangoRest',
        name: 'Django REST Framework',
        icon: FiCode,
      },
      {
        id: 'java',
        name: 'Java',
        icon: FaJava,
      },
      {
        id: 'springBoot',
        name: 'Spring Boot',
        icon: SiSpringboot,
      },
      {
        id: 'restApis',
        name: 'APIs REST',
        icon: FiCpu,
      },
    ],
  },
  {
    id: 'databases',
    title: 'Banco de Dados',
    description: 'Modelagem, consulta e persistência de informações.',
    technologies: [
      {
        id: 'sql',
        name: 'SQL',
        icon: FiDatabase,
      },
      {
        id: 'sqlite',
        name: 'SQLite',
        icon: SiSqlite,
      },
      {
        id: 'postgresql',
        name: 'PostgreSQL',
        icon: SiPostgresql,
      },
      {
        id: 'mongodb',
        name: 'MongoDB',
        icon: SiMongodb,
      },
    ],
  },
  {
    id: 'testsQuality',
    title: 'Testes e Qualidade',
    description: 'Práticas para validar fluxos, APIs e experiências completas.',
    technologies: [
      {
        id: 'cypress',
        name: 'Cypress',
        icon: SiCypress,
      },
      {
        id: 'postman',
        name: 'Postman',
        icon: SiPostman,
      },
      {
        id: 'apiTests',
        name: 'Testes de API',
        icon: FiCheckCircle,
      },
      {
        id: 'e2eTests',
        name: 'Testes end-to-end',
        icon: FiShield,
      },
      {
        id: 'qa',
        name: 'QA',
        icon: FiShield,
      },
      {
        id: 'documentation',
        name: 'Documentação',
        icon: FiFileText,
      },
    ],
  },
  {
    id: 'designProduct',
    title: 'Design e Produto',
    description: 'Ferramentas e práticas para desenhar experiências digitais.',
    technologies: [
      {
        id: 'figma',
        name: 'Figma',
        icon: SiFigma,
      },
      {
        id: 'uiux',
        name: 'UI/UX',
        icon: FiLayers,
      },
      {
        id: 'prototyping',
        name: 'Prototipagem',
        icon: FiLayers,
      },
      {
        id: 'wireframes',
        name: 'Wireframes',
        icon: FiLayout,
      },
      {
        id: 'responsiveDesign',
        name: 'Design responsivo',
        icon: FiMonitor,
      },
    ],
  },
  {
    id: 'dataAi',
    title: 'Dados e IA',
    description: 'Exploração de dados, modelos iniciais e IA aplicada.',
    technologies: [
      {
        id: 'pandas',
        name: 'Pandas',
        icon: SiPandas,
      },
      {
        id: 'scikitLearn',
        name: 'Scikit-learn',
        icon: SiScikitlearn,
      },
      {
        id: 'matplotlib',
        name: 'Matplotlib',
        icon: FiBarChart2,
      },
      {
        id: 'machineLearningIntro',
        name: 'Machine Learning introdutório',
        icon: FaBrain,
      },
      {
        id: 'appliedAiDevelopment',
        name: 'IA aplicada ao desenvolvimento',
        icon: FiCpu,
      },
    ],
  },
  {
    id: 'tools',
    title: 'Ferramentas',
    description: 'Recursos do dia a dia para versionar, escrever e entregar.',
    technologies: [
      {
        id: 'git',
        name: 'Git',
        icon: SiGit,
      },
      {
        id: 'github',
        name: 'GitHub',
        icon: SiGithub,
      },
      {
        id: 'docker',
        name: 'Docker',
        icon: SiDocker,
      },
      {
        id: 'vsCode',
        name: 'VS Code',
        icon: VscVscode,
      },
      {
        id: 'googleColab',
        name: 'Google Colab',
        icon: SiGooglecolab,
      },
    ],
  },
]
