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
  const featuredProject = projects.find((project) => project.featured) ?? projects[0];
  const secondaryProjects = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="section bg-[var(--background)]">
      <Container>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
        >
          <SectionHeading title="My Projects" subtitle="Things I've built." align="center" />
        </motion.div>

        {featuredProject ? (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.08 }}
            className="mt-10 md:mt-12"
          >
            <FeaturedProject project={featuredProject} />
          </motion.div>
        ) : (
          <div className="mt-10 rounded-md border border-[var(--border)] bg-[var(--card)] p-6 text-body text-muted">
            Project data will be added after a verified project is selected.
          </div>
        )}

        {secondaryProjects.length > 0 && (
          <div className="mt-14 md:mt-16">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.1 }}
              className="mb-6 text-center md:text-left"
            >
              <h3 className="text-lg font-bold uppercase tracking-[0.14em] text-[var(--foreground)] md:text-xl">
                Other Noteworthy Projects
              </h3>
            </motion.div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {secondaryProjects.map((project, index) => (
                <motion.div
                  key={project.name}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: motionTokens.duration.normal,
                    ease: motionTokens.ease.standard,
                    delay: 0.12 + index * 0.05,
                  }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
};
