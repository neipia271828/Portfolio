import Header from "../components/Header";
import Me from "../components/Me";
import styles from "../styles/About.module.css";

const skills = [
  { name: "TypeScript", level: 80 },
  { name: "React", level: 75 },
  { name: "Python", level: 70 },
  { name: "CSS / Design Systems", level: 70 },
  { name: "HTML", level: 85 },
  { name: "Vite / Build Tools", level: 60 },
  { name: "Git / GitHub", level: 65 },
]

const interests = [
  {
    icon: "π",
    title: "Mathematics",
    description:
      "円周率、ラマヌジャンの公式、無限級数など、数の美しさに魅了されています。",
  },
  {
    icon: "</>",
    title: "Programming",
    description:
      "Webフロントエンドを中心に、数学やアルゴリズムを可視化するプログラムを作ることが好きです。",
  },
  {
    icon: "AI",
    title: "Artificial Intelligence",
    description:
      "機械学習やLLMの仕組みに関心があり、AIを活用した開発ワークフローを実践しています。",
  },
]

function About() {
  return (
    <>
      <Header currentPage="About" transparent />

      <section className={styles.meSection}>
        <Me />
      </section>

      <section className={styles.sectionHead}>
        <h2 className={styles.h2}>About Me</h2>
      </section>
      <section className={styles.aboutSection}>
        <p className={styles.bio}>
          高専で情報技術を学んでいる学生です。
          数学の美しさとプログラミングの表現力に惹かれ、
          数学的な概念をインタラクティブに可視化するWebアプリケーションを制作しています。
          このポートフォリオサイト自体も、React + TypeScript + Vite で
          ゼロから構築しました。
        </p>
      </section>

      <section className={styles.sectionHead}>
        <h2 className={styles.h2}>Skills</h2>
      </section>
      <section className={styles.skillsSection}>
        <div className={styles.skillsGrid}>
          {skills.map((skill) => (
            <div key={skill.name} className={styles.skillItem}>
              <div className={styles.skillHeader}>
                <span className={styles.skillName}>{skill.name}</span>
                <span className={styles.skillPercent}>{skill.level}%</span>
              </div>
              <div className={styles.skillBarBg}>
                <div
                  className={styles.skillBarFill}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.sectionHead}>
        <h2 className={styles.h2}>Interests</h2>
      </section>
      <section className={styles.interestsSection}>
        <div className={styles.interestsGrid}>
          {interests.map((item) => (
            <div key={item.title} className={styles.interestCard}>
              <span className={styles.interestIcon}>{item.icon}</span>
              <h3 className={styles.interestTitle}>{item.title}</h3>
              <p className={styles.interestDesc}>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.sectionHead}>
        <h2 className={styles.h2}>My Career</h2>
      </section>
      <section className={styles.careerSection}>
        <ul className={styles.timeline}>
          <li className={styles.timelineItem}>
            <div className={styles.timelineYear}>2025年</div>
            <ul className={styles.timelineDetails}>
              <li>4月 高等専門学校に入学</li>
              <li>プログラミングと数学を本格的に学び始める</li>
            </ul>
          </li>
          <li className={styles.timelineItem}>
            <div className={styles.timelineYear}>2026年</div>
            <ul className={styles.timelineDetails}>
              <li>ポートフォリオサイト (Pai314) を構築</li>
              <li>React + TypeScript でインタラクティブな数学可視化に取り組む</li>
              <li>AIを活用した開発ワークフローを実践</li>
            </ul>
          </li>
        </ul>
      </section>
    </>
  )
}

export default About
