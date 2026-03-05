import Header from "../components/Header"
import RamanujanPi from "../components/RamanujanPi"
import styles from "../styles/RamanujanPiPage.module.css"

function RamanujanPiPage() {
  return (
    <>
      <Header currentPage="Projects" />
      <main className={styles.page}>
        <h2 className={styles.heading}>Ramanujan's Pi Formula</h2>
        <p className={styles.lead}>
          1914年にラマヌジャンが発見した公式で円周率を計算し、収束の様子を可視化します。
        </p>
        <RamanujanPi />
      </main>
    </>
  )
}

export default RamanujanPiPage
