'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';
import { FeaturedProject } from './projects/FeaturedProject';
import { ProjectCard } from './projects/ProjectCard';
import { projects } from '../../data/portfolio';
import { motionTokens } from './motion/motionTokens';

export const Projects = () => {
  const shouldReduceMotion = useReducedMotion();

  const primaryProjects = projects.filter(
    (project) => project.priority === 'featured' || project.priority === 'major'
  );
  const supportingProjects = projects.filter(
    (project) => project.priority !== 'featured' && project.priority !== 'major'
  );

  return (
    <section id="projects" className="section border-b border-[var(--border)]">
      <Container>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
        >
          <SectionHeading
            index="01 / Selected Work"
            title="Selected Projects"
            subtitle="Production-oriented AI systems, backend pipelines, and full-stack applications."
          />
        </motion.div>

        <div>
          {primaryProjects.map((project, index) => (
            <FeaturedProject key={project.name} project={project} index={index} />
          ))}
        </div>

        {supportingProjects.length > 0 && (
          <div className="pt-12 md:pt-14">
            <h3 className="font-technical text-xs uppercase tracking-[0.14em] text-[var(--subtle)] mb-2">
              Supporting &amp; Adapted Work
            </h3>
            <div>
              {supportingProjects.map((project, index) => (
                <ProjectCard
                  key={project.name}
                  project={project}
                  index={primaryProjects.length + index}
                />
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
};
