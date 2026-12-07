'use client'

import { useState } from 'react'
import { useLang } from '@/hooks/useLang'
import experienceData from '@/data/experience.json'
import projectsData from '@/data/projects.json'
import skillsData from '@/data/skills.json'
import educationData from '@/data/education.json'
import type { ProjectData } from '@/types'
import styles from './ResumeSection.module.css'

function SkillTag({ raw }: { raw: string }) {
  const [hovered, setHovered] = useState(false)
  return (
    <span
      className={styles.skillTag}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {hovered ? `<${raw} />` : raw}
    </span>
  )
}

export default function ResumeSection() {
  const { t } = useLang()
  const projects: ProjectData[] = projectsData.projects

  return (
    <>
      {/* Timeline: experience (newest first), then education as the starting point */}
      <section className={styles.section}>
        <div className={styles.label}>TIMELINE</div>
        <div className={styles.timeline}>
          {experienceData.experience.map((exp, i) => (
            <div key={i} className={styles.tlItem}>
              <div className={styles.tlDate}>{exp.period}</div>
              <div className={styles.tlRail}><span className={styles.tlDot} /></div>
              <div className={styles.tlBody}>
                <div className={styles.tlHead}>
                  <span className={styles.tlTitle}>{t(exp.role)}</span>
                  <span className={styles.tlOrg}>{t(exp.company)}</span>
                </div>
                <ul className={styles.highlights}>
                  {exp.highlights.map((h, j) => (
                    <li key={j}>{t(h)}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          {educationData.education.map((edu, i) => (
            <div key={`edu-${i}`} className={styles.tlItem}>
              <div className={styles.tlDate}>{edu.period}</div>
              <div className={styles.tlRail}><span className={`${styles.tlDot} ${styles.tlDotEdu}`} /></div>
              <div className={styles.tlBody}>
                <div className={styles.tlHead}>
                  <span className={styles.tlTitle}>{t(edu.school)}</span>
                  <span className={styles.eduDegree}>{t(edu.degree)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className={styles.section}>
        <div className={styles.label}>PRODUCTS</div>
        {projects.map((p) => (
          <div key={p.name} className={styles.product}>
            <div className={styles.productHead}>
              <div className={styles.productName}>
                {p.name}
                {p.status && <span className={styles.statusBadge}>{p.status}</span>}
              </div>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className={styles.productLink}>
                {p.urlLabel} ↗
              </a>
            </div>
            <div className={styles.productMeta}>
              <span className={styles.tlOrg}>{t(p.role)}</span>
              {p.period && <span className={styles.tlDate}>{p.period}</span>}
            </div>
            <ul className={styles.highlights}>
              {p.highlights.map((h, j) => (
                <li key={j}>{t(h)}</li>
              ))}
            </ul>
            <div className={styles.stackRow}>
              {p.stack.map((s) => (
                <span key={s} className={styles.stackPill}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Skills */}
      <section className={styles.section}>
        <div className={styles.label}>SKILLS</div>
        {skillsData.skills.map((group) => (
          <div key={group.group} className={styles.skillGroup}>
            <div className={styles.skillGroupLabel}>{group.group}</div>
            <div className={styles.skillGrid}>
              {group.items.map((item) => (
                <SkillTag key={item} raw={item} />
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  )
}
