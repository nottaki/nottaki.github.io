import Meta from "@/components/Meta"
import { discography } from "@/lib/discography"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/siteconfig"
import { useGSAP } from "@gsap/react"
import { Icon } from "@iconify/react"
import gsap from "gsap"
import { useRef } from "react"
import { Link } from "react-router"

const Home = () => {
    const homeRef = useRef<HTMLDivElement>(null)
    const latestRelease = discography[0]

    useGSAP(() => {
        gsap.from(".home-reveal", {
            autoAlpha: 0,
            y: 24,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
        })

        gsap.from("#latest-release", {
            scrollTrigger: {
                trigger: "#latest-release",
                start: "top 80%",
                toggleActions: "play reverse play reverse",
            },
            autoAlpha: 0,
            y: 24,
            ease: "circ.out",
        })

        gsap.from(".streaming-link", {
            scrollTrigger: {
                trigger: "#latest-release",
                start: "top 60%",
                toggleActions: "play reverse play reverse",
            },
            autoAlpha: 0,
            x: 24,
            duration: 2,
            stagger: 0.12,
            ease: "power3.out",
        })
    }, { scope: homeRef })

    return (
        <>
            <Meta />

            <div
                ref={homeRef}
                className="min-h-screen w-full">
                <section
                    className="relative min-h-[calc(100dvh-60px)] w-full overflow-hidden px-6 py-12 md:px-12 lg:px-20"
                >
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                        <div className="absolute -right-24 top-12 h-72 w-72 rounded-full bg-pink-200/30 blur-3xl" />
                        <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-sky-100/50 blur-3xl" />
                    </div>

                    <div className="relative mx-auto flex min-h-[calc(100dvh-156px)] max-w-6xl items-center">
                        <div className="grid w-full items-center gap-10 md:grid-cols-[1.08fr_0.92fr] md:gap-12">
                            <div className="order-2 md:order-1">
                                <p className="home-reveal mb-5 text-xs font-bold uppercase tracking-[0.28em] text-pink-500">
                                    Independent artist & producer
                                </p>
                                <h2 className="home-reveal max-w-xl text-5xl font-black leading-[0.92] tracking-tight xs:text-6xl md:text-7xl lg:text-[5.5rem]">
                                    Music shaped by emotion, memory, and sound.
                                </h2>
                                <p className="home-reveal mt-6 max-w-lg text-base leading-relaxed text-foreground/65 md:text-lg">
                                    {siteConfig.artist.name} is an independent J-pop and electronic artist and producer, creating original music
                                    with a focus on melody, atmosphere, and thoughtful production.
                                </p>

                                <div className="home-reveal mt-8 flex flex-wrap gap-3">
                                    <Link
                                        to="/discography"
                                        className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-bold text-background transition-all duration-300 hover:-translate-y-0.5 hover:opacity-80 active:translate-y-0"
                                    >
                                        Explore music
                                        <Icon
                                            icon={{
                                                width: 24,
                                                height: 24,
                                                body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-6-6l6 6l-6 6"/>'
                                            }}
                                            width={18}
                                        />
                                    </Link>
                                    <Link
                                        to="/commissions"
                                        className="inline-flex items-center rounded-full border border-border px-5 py-3 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/40 hover:bg-secondary active:translate-y-0"
                                    >
                                        Work with me
                                    </Link>
                                </div>
                            </div>

                            <div className="home-reveal order-1 mx-auto w-full max-w-97.5 md:order-2">
                                <div className="relative group">
                                    <div className="absolute -inset-3 rotate-3 group-hover:rotate-0 rounded-4xl border border-foreground/10 transition-all duration-300 ease-in-out" />
                                    <div className="relative aspect-square overflow-hidden rounded-[1.7rem] bg-secondary rotate-0 group-hover:rotate-3 transition-all duration-300 ease-in-out active:invert">
                                        <img
                                            src={siteConfig.artist.image}
                                            alt="Portrait of notTaki"
                                            className="h-full w-full object-cover pointer-events-none select-none"
                                        />
                                        <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-black/25 to-transparent" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {latestRelease && (
                    <section
                        id="latest-release"
                        className="border-t border-border px-6 py-16 md:px-12 lg:px-20">
                        <div className="mx-auto max-w-6xl">
                            <div className="mb-7 flex items-end justify-between gap-4">
                                <div>
                                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-pink-500">
                                        Latest release
                                    </p>
                                    <h2 className="text-3xl font-black md:text-4xl">Now playing</h2>
                                </div>
                                <Link
                                    to="/discography"
                                    className="hidden text-sm font-bold text-foreground/60 underline decoration-border underline-offset-4 transition-colors hover:text-foreground sm:block"
                                >
                                    All releases
                                </Link>
                            </div>

                            <div className="grid items-stretch gap-5 sm:grid-cols-[minmax(180px,260px)_1fr]">
                                <Link
                                    to={`/discography#${latestRelease.slug}`}
                                    className="group aspect-square overflow-hidden rounded-2xl border border-border bg-secondary"
                                >
                                    <img
                                        src={latestRelease.album_art}
                                        alt={`${latestRelease.title} cover art`}
                                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                    />
                                </Link>

                                <div className="flex min-h-52 flex-col justify-between rounded-2xl border border-border p-6 md:p-8">
                                    <div>
                                        <p className="mb-2 text-sm text-foreground/50">
                                            {/* {latestRelease.released_on} */}
                                            {new Date(latestRelease.released_on).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                        </p>
                                        <h3 className="text-3xl font-black md:text-5xl">
                                            {latestRelease.title}
                                        </h3>
                                        {latestRelease.genre && (
                                            <p className="mt-3 text-sm text-foreground/60">
                                                {latestRelease.genre}
                                            </p>
                                        )}
                                    </div>

                                    <div className="mt-8 flex flex-wrap gap-2">
                                        {latestRelease.platforms.slice(0, 4).map((platform) => (
                                            <a
                                                key={platform.name}
                                                href={platform.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={cn(
                                                    "streaming-link inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-xs font-bold transition-colors hover:border-pink-300 hover:bg-pink-50 hover:text-pink-600",
                                                    platform.link === "#" && "grayscale pointer-events-none"
                                                )}
                                            >
                                                <Icon icon={platform.icon} width={16} />
                                                {platform.name}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}
            </div>
        </>
    )
}

export default Home
