import { useEffect, useState, useMemo } from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import { Link } from "react-router-dom";
import styles from "../styles/ArticleView.module.css";

type Props = {
  articleId: string;
};

type ArticleMeta = {
  id: string;
  title: string;
  date: string;
  summary: string;
};

type TocEntry = {
  id: string;
  text: string;
  level: number;
};

function extractToc(markdown: string): TocEntry[] {
  const entries: TocEntry[] = [];
  const regex = /^(#{1,4})\s+(.+)$/gm;
  let match;
  while ((match = regex.exec(markdown)) !== null) {
    const text = match[2].trim();
    const id = text
      .toLowerCase()
      .replace(/[^\w\s\u3000-\u9fff\uf900-\ufaff-]/g, "")
      .replace(/\s+/g, "-");
    entries.push({ id, text, level: match[1].length });
  }
  return entries;
}

function generateHeadingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s\u3000-\u9fff\uf900-\ufaff-]/g, "")
    .replace(/\s+/g, "-");
}

type HintType = "info" | "warning" | "danger" | "success";

function parseHintBlock(text: string): { type: HintType; content: string } | null {
  const match = text.match(/^{% hint style="(\w+)" %}\s*([\s\S]*?)\s*{% endhint %}$/);
  if (!match) return null;
  return { type: match[1] as HintType, content: match[2] };
}

const hintIcons: Record<HintType, string> = {
  info: "💡",
  warning: "⚠️",
  danger: "🚫",
  success: "✅",
};

function ArticleView({ articleId }: Props) {
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [loadedArticleId, setLoadedArticleId] = useState<string | null>(null);
  const [articles, setArticles] = useState<ArticleMeta[]>([]);
  const [activeId, setActiveId] = useState("");
  const loading = loadedArticleId !== articleId;

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}articles/index.json`)
      .then((res) => res.json())
      .then((data: ArticleMeta[]) => setArticles(data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch(`${import.meta.env.BASE_URL}articles/${articleId}.md`)
      .then((res) => {
        if (!res.ok) throw new Error("記事が見つかりません");
        return res.text();
      })
      .then((text) => {
        if (cancelled) return;
        const fmMatch = text.match(/^---\s*\n([\s\S]*?)\n---/);
        if (fmMatch) {
          const fm = fmMatch[1];
          const titleMatch = fm.match(/^title:\s*(.+)$/m);
          const dateMatch = fm.match(/^date:\s*(.+)$/m);
          if (titleMatch) setTitle(titleMatch[1].trim());
          if (dateMatch) setDate(dateMatch[1].trim());
        }
        const body = text.replace(/^---[\s\S]*?---/, "").trim();
        setContent(body);
        setLoadedArticleId(articleId);
      })
      .catch(() => {
        if (cancelled) return;
        setContent("# 記事が見つかりません");
        setLoadedArticleId(articleId);
      });
    return () => {
      cancelled = true;
    };
  }, [articleId]);

  const toc = useMemo(() => extractToc(content), [content]);

  // Intersection observer for active heading
  useEffect(() => {
    if (toc.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0.1 }
    );
    const headings = document.querySelectorAll(
      `.${styles.content} h1[id], .${styles.content} h2[id], .${styles.content} h3[id], .${styles.content} h4[id]`
    );
    headings.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [toc, loadedArticleId]);

  const currentIndex = articles.findIndex((a) => a.id === articleId);
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const nextArticle =
    currentIndex >= 0 && currentIndex < articles.length - 1
      ? articles[currentIndex + 1]
      : null;

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
        <p>読み込み中...</p>
      </div>
    );
  }

  return (
    <div className={styles.layout}>
      {toc.length > 0 && (
        <aside className={styles.sidebar}>
          <nav className={styles.toc}>
            <p className={styles.tocTitle}>目次</p>
            <ul className={styles.tocList}>
              {toc.map((entry) => (
                <li
                  key={entry.id}
                  className={`${styles.tocItem} ${activeId === entry.id ? styles.tocActive : ""}`}
                  style={{ paddingLeft: `${(entry.level - 1) * 0.75}rem` }}
                >
                  <a href={`#${entry.id}`} className={styles.tocLink}>
                    {entry.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      )}

      <article className={styles.content}>
        {title && (
          <header className={styles.header}>
            <h1 className={styles.title}>{title}</h1>
            {date && <time className={styles.date}>{date}</time>}
          </header>
        )}

        <div className={styles.markdown}>
          <ReactMarkdown
            rehypePlugins={[rehypeHighlight]}
            components={{
              h1: ({ children, ...props }) => {
                const text = String(children);
                const id = generateHeadingId(text);
                return <h1 id={id} {...props}>{children}</h1>;
              },
              h2: ({ children, ...props }) => {
                const text = String(children);
                const id = generateHeadingId(text);
                return <h2 id={id} {...props}>{children}</h2>;
              },
              h3: ({ children, ...props }) => {
                const text = String(children);
                const id = generateHeadingId(text);
                return <h3 id={id} {...props}>{children}</h3>;
              },
              h4: ({ children, ...props }) => {
                const text = String(children);
                const id = generateHeadingId(text);
                return <h4 id={id} {...props}>{children}</h4>;
              },
              blockquote: ({ children }) => {
                const text = String(
                  (children as React.ReactNode[])
                    ?.map((c: React.ReactNode) => {
                      if (c && typeof c === "object" && "props" in c) {
                        return String((c as React.ReactElement<{ children?: React.ReactNode }>).props.children ?? "");
                      }
                      return String(c ?? "");
                    })
                    .join("")
                );
                const hint = parseHintBlock(text.trim());
                if (hint) {
                  return (
                    <div className={`${styles.hint} ${styles[`hint_${hint.type}`]}`}>
                      <span className={styles.hintIcon}>{hintIcons[hint.type]}</span>
                      <span>{hint.content}</span>
                    </div>
                  );
                }
                return <blockquote className={styles.blockquote}>{children}</blockquote>;
              },
            }}
          >
            {content}
          </ReactMarkdown>
        </div>

        <nav className={styles.pageNav}>
          {prevArticle ? (
            <Link to={`/articles/${prevArticle.id}`} className={styles.pageNavPrev}>
              <span className={styles.pageNavLabel}>前の記事</span>
              <span className={styles.pageNavTitle}>{prevArticle.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {nextArticle ? (
            <Link to={`/articles/${nextArticle.id}`} className={styles.pageNavNext}>
              <span className={styles.pageNavLabel}>次の記事</span>
              <span className={styles.pageNavTitle}>{nextArticle.title}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </div>
  );
}

export default ArticleView;
