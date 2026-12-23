import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="grid min-h-[70vh] place-items-center px-5 text-center">
      <div className="flex flex-col items-center gap-4">
        <p className="text-h1 font-bold text-primary">404</p>
        <h1 className="text-h2 font-bold text-surface">Page not found</h1>
        <p className="max-w-md text-text">
          The page you're looking for doesn't exist or has moved.
        </p>
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
    </main>
  );
}