import type { Project } from '../types/portfolio'

export const projects: Project[] = [
  {
    id: 'portfolio',
    title: 'Portfólio pessoal',
    description:
      'Estrutura inicial do site com React, TypeScript e Tailwind CSS.',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    status: 'Em desenvolvimento',
  },
  {
    id: 'dashboard',
    title: 'Dashboard criativo',
    description:
      'Conceito de painel responsivo para organizar métricas e tarefas.',
    tags: ['UI/UX', 'Componentes', 'Responsivo'],
    status: 'Planejado',
  },
  {
    id: 'qaLab',
    title: 'Laboratório de QA',
    description:
      'Coleção de cenários, checklists e aprendizados de testes de software.',
    tags: ['QA', 'Testes', 'Documentação'],
    status: 'Planejado',
  },
]
