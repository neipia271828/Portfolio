import { useEffect, useState } from "react";
import Header from "../components/Header";
import ArticleCard from "../components/ArticleCard";
import styles from "../styles/Articles.module.css";

type ArticleMeta = {
    id: string;
    title: string;
    date: string;
    summary: string;
};

function Articles() {
    const [articles, setArticles] = useState<ArticleMeta[]>([]);

    useEffect(() => {
        fetch("/articles/index.json")
        .then(res => res.json())
        .then(data => setArticles(data));
    }, []);

    return (
        <>
        <Header currentPage="Articles" />
        <section className={styles.section}>
            <h2>記事一覧</h2>
            <div className={styles.grid}>
            {articles.map(article => (
                <ArticleCard key={article.id} {...article} />
            ))}
            </div>
        </section>
        </>
    );
}

export default Articles;
