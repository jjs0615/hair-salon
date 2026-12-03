import Image from "next/image";
import storefront from "../public/storefront.webp";
import neighborhoodMap from "../public/onsu-map.webp";

const SALON_NAME = "묭실헤어";
const PHONE_DISPLAY = "02-6402-0093";
const PHONE_URL = "tel:0264020093";
const ADDRESS = "서울 구로구 경인로 18 1층 1호";
const HOURS = "10:00–20:00";
const DAY_OFF = "수요일 정기휴무";
const STATION_EXIT = "온수역 2번 출구";
const STATION_DISTANCE = "418m";
const NAVER_MAP_URL = "https://map.naver.com/p/entry/place/2061157997";
const NAVER_DIRECTIONS_URL =
  "https://map.naver.com/p/directions/-/14118088.141437609,4507510.16458787,%EB%AC%AD%EC%8B%A4%ED%97%A4%EC%96%B4,2061157997,PLACE_POI/-/car";

type SimpleItem = { name: string; price: string };
type OptionItem = {
  name: string;
  options: { label: string; price: string }[];
};
type PriceItem = SimpleItem | OptionItem;

type MenuCategory = {
  name: string;
  duration: string;
  items: PriceItem[];
  note?: string;
};

const MENU: MenuCategory[] = [
  {
    name: "커트",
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

const ICON_PATHS = {
  phone: [
    "M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z",
  ],
  pin: [
    "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z",
    "M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
  ],
  clock: ["M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z", "M12 7v5l3 2"],
  arrow: ["M6 18 18 6M8 6h10v10"],
  chevron: ["m6 9 6 6 6-6"],
};

function Icon({ name }: { name: keyof typeof ICON_PATHS }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICON_PATHS[name].map((path) => <path key={path} d={path} />)}
    </svg>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="묭실헤어 처음으로">
          묭실헤어<span className="sparkle brand-sparkle" aria-hidden="true" />
        </a>
        <nav className="site-nav" aria-label="주요 메뉴">
          <a href="#about">소개</a>
          <a href="#menu">가격표</a>
          <a href="#contact">오시는 길</a>
        </nav>
        <a className="button button-outline header-booking" href={PHONE_URL}>
          <Icon name="phone" /> 전화 예약
        </a>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="container hero" aria-labelledby="home-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker"><Icon name="pin" /> 온수역 1인 미용실</p>
          <h1 id="home-title" className="hero-title">
            {SALON_NAME}
            <span className="hero-sparkles" aria-hidden="true">
              <span className="sparkle" />
              <span className="sparkle" />
            </span>
          </h1>
          <p className="hero-tagline">한 분씩, 정성껏.</p>
          <p className="hero-description">
            커트부터 펌, 염색까지.<br />
            편한 시간에 전화로 예약해 주세요.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={PHONE_URL}>
              <Icon name="phone" /> 전화 예약
            </a>
            <a className="button button-outline" href={NAVER_MAP_URL} target="_blank" rel="noreferrer">
              <Icon name="pin" /> 네이버 지도
            </a>
          </div>
        </div>
        <figure className="storefront">
          <div className="storefront-image">
            <Image
              src={storefront}
              alt="묭실 간판과 붉은 차양이 있는 매장 입구"
              fill
              sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1240px) 46vw, 574px"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <figcaption className="storefront-caption">
            <span className="caption-dot" aria-hidden="true" />
            경인로변 1층 매장
          </figcaption>
        </figure>
      </div>

      <ul className="quick-info" aria-label="방문 안내">
        <li>
          <a className="quick-item" href="#contact">
            <span className="quick-icon quick-pin"><Icon name="pin" /></span>
            <span><strong>{STATION_EXIT}</strong><span>{STATION_DISTANCE}</span></span>
          </a>
        </li>
        <li>
          <div className="quick-item">
            <span className="quick-icon quick-clock"><Icon name="clock" /></span>
            <span><strong>{HOURS}</strong><span>{DAY_OFF}</span></span>
          </div>
        </li>
        <li>
          <a className="quick-item" href={PHONE_URL}>
            <span className="quick-icon quick-phone"><Icon name="phone" /></span>
            <span><strong>{PHONE_DISPLAY}</strong><span>전화로 예약하기</span></span>
          </a>
        </li>
      </ul>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="container about" aria-labelledby="about-title">
      <div className="about-card">
        <h2 className="section-title" id="about-title">나에게 집중하는 시간</h2>
        <p>
          오롯이 나에게 집중할 수 있는 편안한 살롱입니다.
          혼자 운영하는 1인 미용실로, 방문 전 전화로 시간을 맞춰주세요.
        </p>
      </div>
    </section>
  );
}

function PriceRow({ item }: { item: PriceItem }) {
  if ("options" in item) {
    return (
      <li className="price-item">
        <p className="price-option-name">{item.name}</p>
        <ul className="price-options">
          {item.options.map(({ label, price }) => (
            <li className="price-line" key={label}>
              <span>{label}</span><strong>{price}</strong>
            </li>
          ))}
        </ul>
      </li>
    );
  }

  return (
    <li className="price-item price-line">
      <span>{item.name}</span><strong>{item.price}</strong>
    </li>
  );
}

function MenuSection() {
  return (
    <section id="menu" className="menu-section" aria-labelledby="menu-title">
      <div className="container menu-layout">
        <div>
          <h2 className="section-title" id="menu-title">시술 가격표</h2>
          <p className="section-description">
            가격은 모발 상태와 길이에 따라<br className="desktop-break" /> 달라질 수 있습니다.
          </p>
        </div>
        <div className="menu-list">
          {MENU.map(({ name, duration, items, note }, index) => (
            <details className="menu-card" key={name} open={index === 0}>
              <summary>
                <span className="menu-name">{name}</span>
                <span className="menu-duration">{duration}</span>
                <span className="menu-chevron"><Icon name="chevron" /></span>
              </summary>
              <div className="menu-content">
                <ul className="price-list">
                  {items.map((item) => <PriceRow key={item.name} item={item} />)}
                </ul>
                {note && <p className="menu-note">{note}</p>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="container contact" aria-labelledby="contact-title">
      <div className="contact-copy">
        <h2 className="section-title" id="contact-title">오시는 길</h2>
        <address>{ADDRESS}</address>
        <p className="station">
          <span className="station-line line-1" aria-hidden="true">1</span>
          <span className="station-line line-7" aria-hidden="true">7</span>
          <span className="sr-only">1·7호선 </span>
          <span className="station-label">{STATION_EXIT}에서 {STATION_DISTANCE}</span>
        </p>
        <dl className="visit-info">
          <div>
            <dt>영업시간</dt>
            <dd>{HOURS} <span className="info-dot" aria-hidden="true">·</span> {DAY_OFF}</dd>
          </div>
          <div>
            <dt>전화 예약</dt>
            <dd><a href={PHONE_URL}>{PHONE_DISPLAY}</a></dd>
          </div>
        </dl>
        <p className="visit-note">당일 예약과 주차는 전화로 문의해 주세요.</p>
        <a className="button button-primary" href={NAVER_DIRECTIONS_URL} target="_blank" rel="noreferrer">
          <Icon name="pin" /> 네이버 지도 길찾기 <Icon name="arrow" />
        </a>
      </div>

      <div className="map-panel">
        <a className="map-link" href={NAVER_MAP_URL} target="_blank" rel="noreferrer">
          <Image
            src={neighborhoodMap}
            alt="온수역 2번 출구와 경인로에 있는 묭실헤어 위치"
            sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1240px) 52vw, 612px"
          />
          <span className="map-caption">
            <span><Icon name="pin" /> 네이버 지도에서 위치 보기</span>
            <Icon name="arrow" />
          </span>
        </a>
        <p className="map-credit">
          © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap 기여자</a>
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">본문 바로가기</a>
      <Header />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <ContactSection />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand footer-brand" href="#top">{SALON_NAME}</a>
          <p>© {new Date().getFullYear()} {SALON_NAME}</p>
        </div>
      </footer>
      <nav className="mobile-actions" aria-label="빠른 방문 안내">
        <a className="button button-outline" href={NAVER_DIRECTIONS_URL} target="_blank" rel="noreferrer">
          <Icon name="pin" /> 길찾기
        </a>
        <a className="button button-primary" href={PHONE_URL}>
          <Icon name="phone" /> 전화 예약
        </a>
      </nav>
    </>
  );
}
