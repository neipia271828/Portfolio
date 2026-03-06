import { useNavigate } from "react-router-dom"
import Header from "../components/Header"
import styles from "../styles/Projects.module.css"

type Project = {
  title: string
  label: string
  description: string
  highlights: string[]
  link?: string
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
  {
    title: "Ramanujan's Pi Formula",
    label: "Visualization",
    description:
      "1914年にラマヌジャンが発見した円周率の公式をインタラクティブに可視化。各項の計算過程と驚異的な収束速度をグラフとテーブルで確認できます。",
    highlights: ["Canvas", "Math", "Ramanujan", "Animation"],
    link: "/projects/ramanujan-pi",
  },
  {
    title: "Minesweeper",
    label: "Game",
    description:
      "React + TypeScriptで実装したマインスイーパーゲーム。3段階の難易度選択、タイマー、旗立て機能を備えたクラシックなパズルゲームです。",
    highlights: ["React", "TypeScript", "Game", "Interactive"],
    link: "/projects/minesweeper",
  },
]

function Projects() {
  const navigate = useNavigate()

  return (
    <>
      <Header currentPage="Projects" />
      <main className={styles.page}>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>Selected Work</p>
          <h2 className={styles.heading}>取り組んだプロジェクト</h2>
          <p className={styles.lead}>
            これまでこのサイトの中で形にしてきたものを、現在は5件まとめて掲載しています。
          </p>
        </section>

        <section className={styles.grid} aria-label="Project list">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className={`${styles.card} ${project.link ? styles.clickable : ""}`}
              onClick={project.link ? () => navigate(project.link!) : undefined}
              role={project.link ? "link" : undefined}
              tabIndex={project.link ? 0 : undefined}
              onKeyDown={
                project.link
                  ? (e) => { if (e.key === "Enter") navigate(project.link!) }
                  : undefined
              }
            >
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
