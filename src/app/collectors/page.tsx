import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import Link from "next/link";
import { SignInForm } from "@/app/collectors/signin-form";
import { studioInquiry } from "@/lib/navigation";

export const metadata: Metadata = {
    title: "Collectors Vault | Bård Ionson",
    description: "Private studio notes for collectors of Bård Ionson.",
    alternates: { canonical: "/collectors" },
    robots: { index: false, follow: false },
};

export default async function CollectorsVaultPage() {
    const session = await getServerSession(authOptions);

    // If the user isn't authenticated yet
    if (!session) {
        return (
            <div className="container mx-auto px-4 py-20 min-h-[80vh] flex flex-col items-center justify-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
                <div className="max-w-md w-full glassmorphism rounded-3xl p-8 text-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                    <div className="relative z-10 w-16 h-16 mx-auto bg-black/50 rounded-full border border-white/10 flex items-center justify-center mb-6">
                        <span className="text-2xl">🔒</span>
                    </div>

                    <h1 className="text-3xl font-bold mb-2">Collectors Vault</h1>
                    <p className="text-white/60 mb-8 font-light">
                        Enter your password or connect your wallet to access exclusive work-in-progress notes and unreleased drops.
                    </p>

                    <SignInForm />

                    <div className="mt-8 pt-8 border-t border-white/10">
                        <p className="text-sm text-white/40">Looking to support the new project?</p>
                        <Link href="/balloons-in-the-sky" className="text-sm text-primary hover:text-white transition-colors">
                            Back Balloons In The Sky
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    // Render the Vault Content for Authenticated Users
    return (
        <div className="container mx-auto px-4 py-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="max-w-4xl mx-auto">
                <header className="flex justify-between items-center mb-12 border-b border-white/10 pb-8">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-2 text-primary">
                            The Vault
                        </h1>
                        <p className="text-white/60">Welcome back, Collector.</p>
                    </div>
                    <Link href="/collect" className="text-sm px-4 py-2 border border-white/10 rounded-full hover:bg-white/5 transition-colors">
                        Back to Collect
                    </Link>
                </header>

                <div className="grid gap-8">
                    <section className="glassmorphism rounded-2xl p-8">
                        <div className="flex justify-between items-start mb-6">
                            <h2 className="text-2xl font-bold">Collector Studio Access</h2>
                            <span className="text-sm text-white/40">Studio Archive</span>
                        </div>
                        <p className="text-white/70 mb-6 leading-relaxed">
                            Private previews, early print releases, and hardware updates from the studio are shared directly with collectors.
                            If you hold a work by Bård Ionson and would like current private availability or edition proofs, reach out to the studio directly.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <a href={studioInquiry} className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-full font-medium transition-colors">
                                Contact the studio →
                            </a>
                            <Link href="/collect" className="border border-white/15 hover:bg-white/10 text-white px-6 py-2.5 rounded-full font-medium transition-colors">
                                Browse public collection
                            </Link>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
