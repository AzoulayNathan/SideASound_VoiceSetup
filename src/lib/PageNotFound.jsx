import { useLocation } from 'react-router-dom';

export default function PageNotFound() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="max-w-md w-full text-center">
        <div className="inline-flex items-center gap-3 mb-8 bg-surface-raised rounded-full px-5 py-2 border border-border">
          <span className="text-xs font-syne font-bold tracking-widest text-side-a uppercase">Side A</span>
          <div className="w-px h-4 bg-border" />
          <span className="text-xs font-syne font-bold tracking-widest text-side-b uppercase">Side B</span>
        </div>
        <h1 className="font-syne text-7xl font-bold text-gradient-ab mb-4">404</h1>
        <p className="text-muted-foreground font-inter mb-2">This route doesn&apos;t exist.</p>
        <p className="text-xs text-muted-foreground/70 font-inter mb-8 break-all">{location.pathname}</p>
        <button
          type="button"
          onClick={() => {
            window.location.href = '/';
          }}
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-syne font-bold px-6 py-3 rounded-xl hover:bg-side-a transition-all"
        >
          Back to home
        </button>
      </div>
    </div>
  );
}
