import Header from "../components/Header"
import styles from "../styles/Projects.module.css"

type Project = {
  title: string
  label: string
  description: string
  highlights: string[]
}

const projects: Project[] = [
  {
    title: "このポートフォリオサイト自体",
    label: "Web App",
    description:
      "React と Vite で構築しているポートフォリオ本体です。ページ構成、ブランドトークン、記事導線をまとめて管理しています。",
    highlights: ["React", "Vite", "TypeScript"],
  },
  {
    title: "montecalroコンポーネント",
    label: "Interactive UI",
    description:
      "トップページで表示している MonteCarloPi コンポーネントです。クリックで点をばらまきながら、円周率の近似値を視覚的に確認できます。",
    highlights: ["Canvas", "Animation", "MonteCarloPi"],
  },
  {
    title: "style-guide",
    label: "Design System",
    description:
      "ブランドトークンや配色、タイポグラフィの基準を確認できるスタイルガイドです。見た目の統一と今後の拡張の基準になっています。",
    highlights: ["Tokens", "Brand", "Documentation"],
  },
]

function Projects() {
  return (
    <>
      <Header currentPage="Projects" />
      <main className={styles.page}>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>Selected Work</p>
          <h2 className={styles.heading}>取り組んだプロジェクト</h2>
          <p className={styles.lead}>
            これまでこのサイトの中で形にしてきたものを、現在は3件まとめて掲載しています。
          </p>
        </section>

        <section className={styles.grid} aria-label="Project list">
          {projects.map((project, index) => (
            <article key={project.title} className={styles.card}>
              <div className={styles.cardTop}>
                <p className={styles.index}>Project 0{index + 1}</p>
                <span className={styles.label}>{project.label}</span>
              </div>
              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.description}>{project.description}</p>
              <ul className={styles.highlights}>
                {project.highlights.map((highlight) => (
                  <li key={highlight} className={styles.highlight}>
                    {highlight}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      </main>
    </>
  )
}

export default Projects
