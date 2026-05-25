import type { IconType } from 'react-icons'

export type Technology = {
  id: string
  name: string
  icon: IconType
  status?: string
  statusKey?: 'learning'
}

export type TechnologyGroup = {
  id: string
  title: string
  description: string
  technologies: Technology[]
}

export type Project = {
  id: string
  title: string
  description: string
  tags: string[]
  status: string
  repositoryUrl?: string
  liveUrl?: string
}

export type Experience = {
  id: string
  role: string
  company: string
  period: string
  description: string
  highlights: string[]
}

export type InterestArea = {
  id: string
  title: string
  icon: string
  description: string
}
