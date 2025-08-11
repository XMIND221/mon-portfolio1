import styles from '../styles/Projects.module.css';
import path from 'path';
import fs from 'fs';

export default function Projects({ projects }) {
  return (
    <div className={styles.container}>
      <h1>Mes Projets</h1>
      <ul className={styles.projectList}>
        {projects.map(proj => (
          <li key={proj.id} className={styles.projectItem}>
            <h3>{proj.name}</h3>
            <p>{proj.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function getServerSideProps() {
  const filePath = path.join(process.cwd(), 'data', 'projects.json');
  const jsonData = fs.readFileSync(filePath, 'utf-8');
  const projects = JSON.parse(jsonData);

  return {
    props: {
      projects,
    },
  };
}
