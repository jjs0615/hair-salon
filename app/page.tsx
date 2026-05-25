import type { Metadata } from "next";

const SALON_NAME = "묭실";
const PHONE_DISPLAY = "02-6402-0093";
const PHONE_TEL = "0264020093";
const ADDRESS_LINE1 = "서울 구로구 경인로 18";
const ADDRESS_LINE2 = "1층 1호";
const HOURS = [
  { day: "월요일", time: "10:00 – 20:00" },
  { day: "화요일", time: "10:00 – 20:00" },
  { day: "수요일", time: "정기휴무" },
  { day: "목요일", time: "10:00 – 20:00" },
  { day: "금요일", time: "10:00 – 20:00" },
  { day: "토요일", time: "10:00 – 20:00" },
  { day: "일요일", time: "10:00 – 20:00" },
];

export const metadata: Metadata = {
  title: `${SALON_NAME} | 정성을 담은 헤어 케어`,
  description:
    "소중한 분들의 아름다움을 위해 정성을 다합니다. 전화 예약을 환영합니다.",
};

type SimpleItem = { name: string; price: string };
type OptionItem = {
  name: string;
  options: { label: string; price: string }[];
};
type PriceItem = SimpleItem | OptionItem;

type MenuCategory = {
  name: string;
  nameEn: string;
  duration: string;
  items: PriceItem[];
  note?: string;
};

const MENU: MenuCategory[] = [
  {
    name: "커트",
    nameEn: "Cut",
    duration: "약 1시간",
    items: [
      { name: "여자 커트 (샴푸 별도)", price: "18,000원" },
      { name: "남자 커트 (유아 · 학생 · 성인)", price: "15,000원" },
      { name: "앞머리 커트", price: "3,000원" },
    ],
    note: "남/녀 디자인커트는 별도 비용이 발생합니다.",
  },
  {
    name: "일반 펌",
    nameEn: "Perm",
    duration: "1시간 30분 – 2시간",
    items: [
      { name: "여자 일반 펌", price: "50,000원~" },
      { name: "남자 일반 펌", price: "40,000원~" },
      { name: "특수펌 (히피펌 등)", price: "100,000원~" },
      { name: "다운펌 (옆)", price: "15,000원" },
      { name: "다운펌 (전체)", price: "30,000원" },
      { name: "경로우대 (75세 이상)", price: "35,000원" },
    ],
  },
  {
    name: "열 펌",
    nameEn: "Heat Perm",
    duration: "2시간 – 2시간 30분",
    items: [
      { name: "매직 / 볼륨 매직", price: "100,000원~" },
      { name: "뿌리 매직", price: "70,000원" },
      { name: "디지털 세팅", price: "100,000원~" },
      { name: "매직 디지털", price: "130,000원~" },
    ],
  },
  {
    name: "염색",
    nameEn: "Color",
    duration: "1시간 30분 – 2시간",
    items: [
      {
        name: "뿌리 염색 (3cm 기준)",
        options: [
          { label: "베이직", price: "35,000원" },
          { label: "프리미엄", price: "50,000원" },
        ],
      },
      {
        name: "전체 염색",
        options: [
          { label: "베이직", price: "50,000원~" },
          { label: "프리미엄", price: "70,000원~" },
        ],
      },
      {
        name: "남자 전체 염색",
        options: [
          { label: "베이직", price: "40,000원~" },
          { label: "프리미엄", price: "60,000원~" },
        ],
      },
      { name: "탈색 (프리미엄만 가능)", price: "90,000원~" },
      { name: "뿌리 탈색 (프리미엄만 가능)", price: "50,000원~" },
    ],
    note: "모든 염색은 커트 가격 별도입니다.",
  },
  {
    name: "기타",
    nameEn: "Extra",
    duration: "약 30분~",
    items: [
      { name: "드라이", price: "15,000원" },
      { name: "매직 드라이", price: "20,000원" },
      { name: "샴푸만", price: "10,000원" },
      { name: "클리닉", price: "30,000원~" },
    ],
    note: "모든 시술은 머리 길이에 따라 추가 비용이 발생합니다.",
  },
];

function PhoneIcon() {
  return (
    <svg
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
      />
    </svg>
  );
}

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#faf9f7]/95 backdrop-blur-sm border-b border-[#e8e8e8]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="font-serif font-light text-lg tracking-[0.2em] text-[#111111]"
        >
          {SALON_NAME}
        </a>

        <nav className="hidden md:flex items-center gap-10" aria-label="주요 메뉴">
          {[
            { label: "소개", href: "#about" },
            { label: "가격표", href: "#menu" },
            { label: "오시는길", href: "#contact" },
          ].map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="font-sans font-light text-sm tracking-[0.12em] text-[#666666] hover:text-[#111111] transition-colors duration-200"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* 모바일: 전화 예약 버튼 */}
        <a
          href={`tel:${PHONE_TEL}`}
          className="md:hidden flex items-center gap-1.5 font-sans font-light text-xs tracking-[0.15em] text-[#111111] border border-[#111111] px-4 py-2"
        >
          <PhoneIcon />
          예약
        </a>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-16">
      <div className="max-w-2xl mx-auto">
        <p className="font-sans font-light text-xs tracking-[0.5em] uppercase text-[#666666] mb-8">
          Hair Salon
        </p>

        <h1 className="font-serif font-extralight text-[2.4rem] md:text-[4.5rem] leading-[1.25] tracking-tight text-[#111111] mb-8 break-keep">
          당신의 아름다움을
          <br />
          <span className="font-light">가장 가까이에서</span>
        </h1>

        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="h-px w-12 bg-[#cccccc]" />
          <p className="font-sans font-light text-sm tracking-[0.15em] text-[#555555]">
            전화 예약
          </p>
          <div className="h-px w-12 bg-[#cccccc]" />
        </div>

        <p className="font-sans font-light text-[0.9rem] text-[#888888] leading-[1.9] tracking-wide mb-12">
          복잡한 온라인 예약 없이,
          <br />
          전화 한 통으로 편하게 방문 시간을 맞춰드립니다.
        </p>

        <a
          href={`tel:${PHONE_TEL}`}
          className="inline-flex items-center gap-3 bg-[#111111] text-white font-sans font-light text-sm tracking-[0.25em] px-12 py-4 hover:bg-[#2a2a2a] transition-colors duration-300"
        >
          <PhoneIcon />
          전화로 예약하기
        </a>

        <p className="mt-6 font-sans font-light text-sm tracking-[0.15em] text-[#666666]">
          {PHONE_DISPLAY}
        </p>
      </div>

      {/* 스크롤 안내 */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-px h-8 bg-[#cccccc]" />
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-32 px-6 border-t border-[#e8e8e8]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-sans font-light text-xs tracking-[0.5em] uppercase text-[#666666] mb-4">
            About
          </p>
          <h2 className="font-serif font-light text-4xl text-[#111111]">
            소개
          </h2>
        </div>

        <div className="max-w-xl mx-auto text-center space-y-6">
          <p className="font-sans font-normal text-base text-[#444444] leading-[1.95]">
            오롯이 나에게 집중할 수 있는 편안한 살롱입니다.
          </p>
          <p className="font-sans font-normal text-base text-[#444444] leading-[1.95]">
            화려함보다 정성을 중요하게 생각합니다.
            <br />
            오직 머리카락에만 집중하며, 매번 편안하고
            <br />
            만족스러운 시간을 드리겠습니다.
          </p>
          <p className="font-sans font-normal text-base text-[#444444] leading-[1.95]">
            혼자 운영하는 1인 살롱이기에,
            <br />
            방문 전 전화 예약을 권장드립니다.
          </p>
        </div>

        <div className="flex justify-center mt-14">
          <a
            href={`tel:${PHONE_TEL}`}
            className="font-sans font-light text-sm tracking-[0.2em] text-[#333333] border-b border-[#333333] pb-0.5 hover:text-[#888888] hover:border-[#888888] transition-colors duration-200"
          >
            {PHONE_DISPLAY} — 전화로 예약하기
          </a>
        </div>
      </div>
    </section>
  );
}

function PriceRow({ item }: { item: PriceItem }) {
  if ("options" in item) {
    return (
      <div className="py-4 border-b border-[#eeeeee] last:border-0">
        <p className="font-sans font-normal text-sm text-[#222222] mb-3">
          {item.name}
        </p>
        <div className="space-y-2 pl-3 border-l-2 border-[#e8e8e8]">
          {item.options.map((opt) => (
            <div key={opt.label} className="flex justify-between items-center">
              <span className="font-sans font-normal text-sm text-[#666666]">
                {opt.label}
              </span>
              <span className="font-sans font-normal text-sm text-[#333333] tabular-nums">
                {opt.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="flex justify-between items-center py-4 border-b border-[#eeeeee] last:border-0">
      <span className="font-sans font-normal text-sm text-[#222222]">
        {item.name}
      </span>
      <span className="font-sans font-normal text-sm text-[#333333] tabular-nums whitespace-nowrap ml-4">
        {item.price}
      </span>
    </div>
  );
}

function MenuSection() {
  return (
    <section id="menu" className="py-32 px-6 bg-white border-t border-[#e8e8e8]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <p className="font-sans font-light text-xs tracking-[0.5em] uppercase text-[#666666] mb-4">
            Services &amp; Pricing
          </p>
          <h2 className="font-serif font-light text-4xl text-[#111111]">
            가격표
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {MENU.map((cat) => (
            <div
              key={cat.nameEn}
              className="border border-[#e8e8e8] p-8 bg-white hover:border-[#cccccc] transition-colors duration-300"
            >
              {/* 카테고리 헤더 */}
              <div className="flex items-start justify-between mb-7">
                <div>
                  <p className="font-sans font-normal text-xs tracking-[0.3em] uppercase text-[#555555] mb-2">
                    {cat.nameEn}
                  </p>
                  <h3 className="font-serif font-normal text-2xl text-[#111111]">
                    {cat.name}
                  </h3>
                </div>
                <span className="font-sans font-normal text-xs text-[#777777] border border-[#dddddd] px-2.5 py-1 whitespace-nowrap">
                  {cat.duration}
                </span>
              </div>

              {/* 가격 목록 */}
              <div>
                {cat.items.map((item, i) => (
                  <PriceRow key={i} item={item} />
                ))}
              </div>

              {/* 안내 문구 */}
              {cat.note && (
                <p className="mt-5 font-sans font-normal text-xs text-[#888888] leading-relaxed">
                  * {cat.note}
                </p>
              )}
            </div>
          ))}
        </div>

        <p className="text-center font-sans font-light text-xs text-[#666666] mt-12 tracking-wider">
          가격은 모발 상태 및 길이에 따라 달라질 수 있습니다.
        </p>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-32 px-6 border-t border-[#e8e8e8]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <p className="font-sans font-light text-xs tracking-[0.5em] uppercase text-[#666666] mb-4">
            Find Us
          </p>
          <h2 className="font-serif font-light text-4xl text-[#111111]">
            오시는길
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          {/* 주소 & 전화 */}
          <div className="space-y-12">
            <div>
              <p className="font-sans font-light text-[0.65rem] tracking-[0.4em] uppercase text-[#666666] mb-4">
                Address
              </p>
              <address className="not-italic font-sans font-normal text-base text-[#333333] leading-[1.9]">
                {ADDRESS_LINE1}
                {ADDRESS_LINE2 && (
                  <>
                    <br />
                    {ADDRESS_LINE2}
                  </>
                )}
              </address>
            </div>

            <div>
              <p className="font-sans font-light text-[0.65rem] tracking-[0.4em] uppercase text-[#666666] mb-4">
                Phone
              </p>
              <a
                href={`tel:${PHONE_TEL}`}
                className="font-serif font-light text-3xl text-[#111111] hover:text-[#555555] transition-colors duration-200 tracking-wider"
              >
                {PHONE_DISPLAY}
              </a>
              <p className="font-sans font-normal text-sm text-[#777777] mt-2">
                전화 예약만 가능합니다
              </p>
            </div>
          </div>

          {/* 영업시간 */}
          <div>
            <p className="font-sans font-light text-[0.65rem] tracking-[0.4em] uppercase text-[#666666] mb-6">
              Hours
            </p>
            <div className="space-y-0">
              {HOURS.map(({ day, time }) => (
                <div
                  key={day}
                  className="flex justify-between items-center py-4 border-b border-[#f0f0f0]"
                >
                  <span className="font-sans font-normal text-base text-[#333333]">
                    {day}
                  </span>
                  <span
                    className={`font-sans font-normal text-base ${
                      time === "정기휴무"
                        ? "text-[#666666]"
                        : "text-[#111111]"
                    }`}
                  >
                    {time}
                  </span>
                </div>
              ))}
            </div>
            <p className="font-sans font-normal text-sm text-[#777777] mt-6 leading-relaxed">
              방문 전 전화 예약을 권장드립니다.
              <br />
              당일 예약도 가능하오니 편하게 연락 주세요.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-[#e8e8e8] bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
        <p className="font-serif font-light text-base tracking-[0.2em] text-[#444444]">
          {SALON_NAME}
        </p>
        <p className="font-sans font-light text-xs text-[#cccccc] tracking-wider">
          © {new Date().getFullYear()} {SALON_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <a
        href={`tel:${PHONE_TEL}`}
        className="flex items-center justify-center gap-3 w-full bg-[#111111] text-white py-4 font-sans font-light text-sm tracking-[0.2em] active:bg-[#333333] transition-colors"
      >
        <PhoneIcon />
        전화로 예약하기
        <span className="text-[#888888] font-light text-xs ml-1 tracking-widest">
          {PHONE_DISPLAY}
        </span>
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main className="relative pb-[64px] md:pb-0">
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <ContactSection />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  );
}
