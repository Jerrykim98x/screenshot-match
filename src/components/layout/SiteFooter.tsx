import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/brand/Logo";
import { BRAND, NAV_ITEMS } from "@/data/site";

const INFO_LINKS = [
  { label: "서비스 소개", hash: "about" },
  { label: "자주 묻는 질문", hash: "faq" },
  { label: "이용 안내", hash: "guide" },
  { label: "개인정보 처리 안내", hash: "privacy" },
] as const;

export function SiteFooter() {
  return (
    <footer className="night-surface mt-20">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-4 max-w-xs font-display text-[0.9375rem] leading-relaxed text-ivory/80">
            {BRAND.slogan}
          </p>
        </div>
        <nav aria-label="서비스">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">서비스</h2>
          <ul className="mt-3 flex flex-col">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="block py-2 text-[0.9375rem] text-ivory/85 hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="안내">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">안내</h2>
          <ul className="mt-3 flex flex-col">
            {INFO_LINKS.map((item) => (
              <li key={item.hash}>
                <Link
                  to="/"
                  hash={item.hash}
                  className="block py-2 text-[0.9375rem] text-ivory/85 hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-ivory/10">
        <div className="mx-auto w-full max-w-6xl px-5 py-6 text-xs leading-relaxed text-ivory/60 sm:px-8">
          <p>
            달빛서재는 현재 출시를 준비하고 있어요. 화면에 보이는 사주 분석과 운세 내용은 모두 디자인
            미리보기용 예시 데이터예요.
          </p>
          <p className="mt-2">© 2026 {BRAND.name} · {BRAND.englishName}</p>
        </div>
      </div>
    </footer>
  );
}
