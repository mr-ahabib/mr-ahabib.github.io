export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-background px-6 text-center">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-4xl text-foreground">Page not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">The page you are looking for does not exist.</p>
        <a href={import.meta.env.BASE_URL} className="btn btn-primary mt-8">
          Back to home
        </a>
      </div>
    </div>
  );
}
