export default function HomePage() {
  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 sm:py-8">
      <section className="shell panel px-8 py-8 sm:px-12 sm:py-10 lg:px-16 lg:py-12">
        <header className="flex flex-wrap items-center justify-between gap-6">
          <div className="text-2xl font-extrabold tracking-[0.02em] text-black">
            <span>Semmel</span>
            <span className="text-accent">Tech</span>
          </div>

          <div className="flex flex-wrap items-center gap-8 text-sm font-semibold text-black/65">
            <nav className="flex flex-wrap items-center gap-6 sm:gap-7">
              <a href="#home" className="text-accent">
                Home
              </a>
              <a href="#products" className="transition hover:text-accent">
                Products
              </a>
              <a href="#services" className="transition hover:text-accent">
                Services
              </a>
              <a href="#blog" className="transition hover:text-accent">
                Blog
              </a>
              <a href="#contact" className="transition hover:text-accent">
                Contact Us
              </a>
            </nav>
          </div>
        </header>

        <div
          id="home"
          className="grid gap-12 pb-8 pt-12 lg:grid-cols-[1fr_0.92fr] lg:items-center lg:pb-12 lg:pt-16"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold uppercase tracking-[0.26em] text-black/30">
              AI services for business
            </p>

            <h1 className="mt-5 text-[3.25rem] font-extrabold leading-[0.92] tracking-[-0.06em] text-black sm:text-[4.5rem] lg:text-[5.75rem]">
              AI-driven
              <br />
              digital
              <br />
              marketing.
            </h1>

            <p className="muted mt-6 max-w-lg text-lg leading-8">
              Focused, practical AI services built to improve marketing
              performance for businesses.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#services" className="button button-primary">
                View service
              </a>
              <a href="#products" className="button button-secondary text-black">
                Products
              </a>
            </div>
          </div>

          <div className="relative mx-auto flex h-[360px] w-full max-w-[440px] items-end justify-center sm:h-[430px]">
            <div className="absolute bottom-0 h-12 w-[75%] rounded-full bg-black/8 blur-2xl" />
            <div className="absolute left-7 top-24 h-36 w-20 rounded-[2rem] bg-[linear-gradient(180deg,#edcc8a,#b56e26)] shadow-[0_20px_40px_rgba(181,110,38,0.24)]" />
            <div className="absolute left-24 top-36 h-28 w-16 rounded-[999px] bg-[linear-gradient(180deg,#d6a35a,#b97024)] shadow-[0_20px_35px_rgba(185,112,36,0.2)]" />
            <div className="absolute left-[7.4rem] top-[7.1rem] h-14 w-14 rounded-full bg-[linear-gradient(180deg,#ddb266,#c37a2b)] shadow-[0_16px_30px_rgba(195,122,43,0.2)]" />
            <div className="absolute left-[11.5rem] top-16 h-44 w-24 rounded-[2rem] bg-[linear-gradient(180deg,#f4db9f,#c57c2d)] shadow-[0_24px_40px_rgba(197,124,45,0.24)]" />
            <div className="absolute left-[13.4rem] top-5 flex h-36 w-20 items-start justify-center rounded-[1.5rem] bg-[linear-gradient(180deg,#2f3136,#17191d)] shadow-[0_22px_40px_rgba(0,0,0,0.16)]">
              <div className="mt-5 h-2 w-2 rounded-full bg-accent" />
              <div className="absolute inset-x-4 bottom-6 h-10 rounded-xl bg-white/6" />
            </div>
            <div className="absolute right-12 top-28 h-32 w-20 rounded-[2rem] bg-[linear-gradient(180deg,#f1d28d,#c57a29)] shadow-[0_20px_40px_rgba(197,122,41,0.24)]" />
            <div className="absolute right-24 top-40 h-44 w-16 rounded-[999px] bg-[linear-gradient(180deg,#f2d9a0,#cc842f)] shadow-[0_20px_35px_rgba(204,132,47,0.24)]" />
            <div className="absolute right-[7.7rem] top-[7.9rem] h-14 w-14 rounded-full bg-[linear-gradient(180deg,#ddaf65,#bf782a)] shadow-[0_16px_30px_rgba(191,120,42,0.2)]" />
            <div className="absolute bottom-0 right-[4.8rem] h-56 w-24 rounded-[2.2rem] bg-[linear-gradient(180deg,#d6a256,#ae621f)] shadow-[0_24px_45px_rgba(174,98,31,0.24)]" />
            <div className="absolute bottom-0 left-[8.9rem] h-28 w-16 rounded-[1.8rem] bg-[linear-gradient(180deg,#807a73,#4e4943)] shadow-[0_16px_30px_rgba(78,73,67,0.16)]" />
          </div>
        </div>
      </section>
    </main>
  );
}
