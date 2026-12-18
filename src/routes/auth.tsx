import { createSignal, For, onSettled } from "solid-js";
import { useNavigate } from "@solidjs/router";
import { EmailInput } from "@/components/EmailInput";

const SLIDES = [
  { name: "anime" },
  { name: "movie" },
  { name: "tv-shows" },
] as const;
const WIDTHS = [640, 1024, 1440, 1920, 2560];
const INTERVAL_MS = 3000;

export default function Auth() {
  const navigate = useNavigate();
  const [active, setActive] = createSignal(0);

  onSettled(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % SLIDES.length), INTERVAL_MS);
    return () => clearInterval(id);
  });

  return (
    <div class="relative w-full min-h-screen overflow-hidden">
      <div class="fixed inset-0 z-0 pointer-events-none select-none" aria-hidden="true">
        <For each={SLIDES}>
          {(slide, i) => (
            <picture
              class="absolute inset-0 transition-opacity duration-1000 ease-in-out"
              style={{ opacity: active() === i() ? 1 : 0 }}
            >
              <source
                type="image/avif"
                srcset={WIDTHS.map((w) => `/${slide.name}-${w}.avif ${w}w`).join(", ")}
                sizes="100vw"
              />
              <img
                src={`/${slide.name}.jpg`}
                alt=""
                fetchpriority={i() === 0 ? "high" : "low"}
                loading="eager"
                decoding="async"
                class="w-full h-full object-cover object-center brightness-30"
              />
            </picture>
          )}
        </For>
      </div>

      <div class="relative z-10 w-full h-screen flex flex-col justify-between py-4">
        <div class="flex flex-col flex-wrap gap-1 base-text">
          <p class="headline">ENTER<br />THE FRAME.</p>
          <p class="subtitle">A spatial archive for film, anime &amp; much more.</p>
        </div>

        <div class="flex flex-col gap-2 bg-primary p-3 rounded-md">
          <EmailInput onValidSubmit={() => navigate("/feed")} />

          <div class="divider-container">
            <hr class="divider" />
            <span>OR</span>
            <hr class="divider" />
          </div>
        </div>
      </div>
    </div>
  );
}