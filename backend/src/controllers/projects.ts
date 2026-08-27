import { Request, Response } from 'express';
import { z } from 'zod';
import projects from '../data/projects';

const ProjectSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().min(10).max(500),
  techStack: z.array(z.string()).min(1),
  liveUrl: z.string().url().optional(),
  githubUrl: z.string().url().optional(),
  image: z.string().optional(),
  year: z.number().int().min(2000).max(2100),
});

export const getAllProjects = (_req: Request, res: Response) => {
  res.json(projects);
};

export const getProjectById = (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const project = projects.find((p) => p.id === id);

  if (!project) {
    res.status(404).json({ error: `Project with id ${id} not found` });
    return;
  }

  res.json(project);
};

export const createProject = (req: Request, res: Response) => {
  const result = ProjectSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      error: 'Invalid input',
      details: result.error.flatten().fieldErrors,
    });
    return;
  }

  const newProject = {
    id: projects.length > 0 ? Math.max(...projects.map((p) => p.id)) + 1 : 1,
    ...result.data,
  };

  projects.push(newProject);
  res.status(201).json(newProject);
};

export const deleteProject = (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const index = projects.findIndex((p) => p.id === id);

  if (index === -1) {
    res.status(404).json({ error: `Project with id ${id} not found` });
    return;
  }

  const deleted = projects.splice(index, 1)[0];
  res.json({ message: 'Project deleted successfully', project: deleted });
};
