import css from "./not-found.module.css";

const NotFound = () => {
  return (
    <main className={css.page}>
      <div className="container">
        <div className={css.content}>
          <p className={css.code}>404</p>

          <h1 className={css.title}>Page not found</h1>

          <p className={css.description}>
            Sorry, the page you are looking for doesn&apos;t exist or has been
            moved.
          </p>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
