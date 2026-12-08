import Head from "next/head";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/Components/ui/button";

export default function NotFoundPage() {
  return (
    <>
      <Head>
        <title>Page not found | Mahmoud Hussein</title>
        <meta
          name="description"
          content="This page is not part of Mahmoud Hussein's portfolio."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className="section-container text-center">
        <h1 className="text-xl font-sans font-normal tracking-normal text-muted">
          Page not found.
        </h1>
        <div className="mt-6">
          <Button href="/projects" variant="outline">
            <ArrowLeft size={18} /> Back to Projects
          </Button>
        </div>
      </main>
    </>
  );
}
