import { LEGAL } from "@/lib/legal";

export const LegalPage = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => {
  return (
    <article className="max-w-3xl mx-auto py-6 flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="text-sm text-primary/80 mt-1">
          Last updated: {LEGAL.lastUpdated}
        </p>
      </header>
      {LEGAL.showDraftNotice && (
        <div
          role="note"
          className="rounded-md border border-amber-600 bg-amber-50 text-amber-950 p-3 text-sm"
        >
          <strong>Draft – not yet reviewed by a lawyer.</strong> Text in
          [square brackets] must be replaced with your real details before
          launch.
        </div>
      )}
      {children}
    </article>
  );
};

export const LegalSection = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="flex flex-col gap-2 text-primary/90 leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1">
        {children}
      </div>
    </section>
  );
};
