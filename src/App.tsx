import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowUpRight, Menu, X, Plus, Minus, Instagram, Facebook } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { rooms } from './data/rooms';
import RoomDetailPage from './RoomDetailPage';

// GSAP plugins are registered only in the browser. This keeps the page safe to prerender.
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ROOM_SLIDE_INTERVAL = 2600;

function RoomPhoto({
  images,
  alt,
  number,
  onOpen,
}: {
  images: string[];
  alt: string;
  number: string;
  onOpen: () => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const safeImages = images.filter(Boolean);

  useEffect(() => {
    if (safeImages.length < 2 || paused) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((current) => (current + 1) % safeImages.length);
      }
    }, ROOM_SLIDE_INTERVAL);

    return () => window.clearInterval(timer);
  }, [safeImages.length, paused]);

  return (
    <div
      className="room-photo image-reveal"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
      aria-label={`${alt} — ảnh ${activeIndex + 1} trên ${safeImages.length}`}
    >
      {safeImages.map((image, index) => (
        <img
          key={`${image}-${index}`}
          className={`room-slide-image${index === activeIndex ? ' is-active' : ''}`}
          src={image}
          alt={index === activeIndex ? alt : ''}
          aria-hidden={index !== activeIndex}
          loading="lazy"
          decoding="async"
        />
      ))}
      <span className="room-index">{number} / 05</span>
      <span className="room-slide-count" aria-hidden="true">
        {String(activeIndex + 1).padStart(2, '0')} <i>/</i> {String(safeImages.length).padStart(2, '0')}
      </span>
      <button className="room-arrow" onClick={onOpen} aria-label={`Xem chi tiết ${alt}`}>
        <ArrowUpRight />
      </button>
    </div>
  );
}

const photos = {
  hero: '/images/them-living-room-hero.webp',
  story: '/images/them-living-room.webp',
  morning: '/images/them-slow-morning.webp',
  gathering: '/images/them-good-moments-kitchen-natural.webp',
  dalat: '/images/them-da-lat-feeling-natural.webp',
  detail: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=85',
  outside: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1800&q=85',
};

const faqs = [
  ['Thềm có bao nhiêu phòng?', 'Thềm có 5 phòng: 2 phòng đôi, 2 phòng đơn và 1 phòng đơn nhỏ.'],
  ['Có thể thuê nguyên căn không?', 'Có. Thềm có lựa chọn thuê nguyên căn dành cho nhóm bạn và gia đình.'],
  ['Thềm cách trung tâm Đà Lạt bao xa?', 'Thềm cách trung tâm khoảng 4 km. Đường di chuyển rộng và tương đối thuận tiện.'],
  ['Làm thế nào để đặt phòng?', 'Bạn có thể gửi yêu cầu qua Facebook hoặc liên hệ trực tiếp với Thềm để kiểm tra ngày trống và giá phòng.'],
];

function HomePage({ search }: { search: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const requestedRoomId = new URLSearchParams(search).get('room');
  const requestedRoom = rooms.find((room) => room.id === requestedRoomId);
  const [form, setForm] = useState({ name: '', phone: '', checkin: '', checkout: '', guests: '2', room: 'Chưa chọn', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // Apply a room query after hydration so the prerendered HTML and the initial
  // browser render stay identical, including links from a room detail page.
  useEffect(() => {
    if (!requestedRoom) return;
    setForm((current) => ({
      ...current,
      room: `${requestedRoom.number} — ${requestedRoom.name} (${requestedRoom.type})`,
    }));
  }, [requestedRoomId]);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
    let raf = 0;
    const tick = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.from('.hero-copy > *', { y: 55, opacity: 0, duration: 1.15, stagger: 0.16, ease: 'power3.out', delay: 0.35 });
      gsap.from('.hero-image', { clipPath: 'inset(12% 8% 12% 8%)', scale: 1.08, duration: 1.7, ease: 'power3.inOut' });
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(el, { y: 45, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
      });
      gsap.utils.toArray<HTMLElement>('.image-reveal').forEach((el) => {
        gsap.fromTo(el, { clipPath: 'inset(10% 7% 10% 7%)', scale: 1.04 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.35, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
      });
      gsap.to('.hero-image img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

      // Editorial pinned storytelling: keep the frame fixed while each image is
      // revealed and its accompanying copy enters in a separate, restrained beat.
      const storySlides = gsap.utils.toArray<HTMLElement>('.story-slide');
      const desktopStory = window.matchMedia('(min-width: 651px)').matches;
      if (storySlides.length > 1 && desktopStory) {
        const getParts = (slide: HTMLElement) => ({
          imageFrame: slide.querySelector<HTMLElement>('.story-image'),
          image: slide.querySelector<HTMLElement>('.story-image img'),
          copy: slide.querySelectorAll<HTMLElement>('.story-copy > *'),
        });

        storySlides.forEach((slide, index) => {
          const parts = getParts(slide);
          gsap.set(slide, { autoAlpha: index === 0 ? 1 : 0, y: 0 });
          if (parts.imageFrame) gsap.set(parts.imageFrame, { clipPath: index === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' });
          if (parts.image) gsap.set(parts.image, { scale: index === 0 ? 1 : 1.12, yPercent: 0 });
          if (index > 0) gsap.set(parts.copy, { autoAlpha: 0, y: 24 });
        });

        const storyTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: '.story-pin',
            start: 'top top',
            end: `+=${(storySlides.length - 1) * 1150}`,
            // The stage is CSS-sticky inside a pre-sized scroll track.
            // This keeps the pinned storytelling without a late pin spacer,
            // which was the strongest layout-shift candidate in this page.
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });

        storySlides.slice(1).forEach((slide, index) => {
          const previous = storySlides[index];
          const previousParts = getParts(previous);
          const nextParts = getParts(slide);
          const at = index;

          // Let the outgoing copy drift away first; the photograph follows with a soft fade.
          storyTimeline.to(previousParts.copy, {
            autoAlpha: 0,
            y: -18,
            duration: 0.28,
            stagger: 0.025,
            ease: 'power2.in',
          }, at);
          if (previousParts.imageFrame) {
            storyTimeline.to(previousParts.imageFrame, {
              autoAlpha: 0.35,
              scale: 0.985,
              duration: 0.38,
              ease: 'power1.inOut',
            }, at + 0.08);
          }
          storyTimeline.set(slide, { autoAlpha: 1, zIndex: index + 2 }, at + 0.18);
          if (nextParts.imageFrame) {
            storyTimeline.fromTo(nextParts.imageFrame,
              { clipPath: 'inset(0% 0% 100% 0%)', autoAlpha: 0.7 },
              { clipPath: 'inset(0% 0% 0% 0%)', autoAlpha: 1, duration: 0.58, ease: 'power2.inOut' },
              at + 0.18,
            );
          }
          if (nextParts.image) {
            storyTimeline.fromTo(nextParts.image,
              { scale: 1.12, yPercent: 2 },
              { scale: 1, yPercent: 0, duration: 0.72, ease: 'power2.out' },
              at + 0.18,
            );
          }
          storyTimeline.fromTo(nextParts.copy,
            { autoAlpha: 0, y: 26 },
            { autoAlpha: 1, y: 0, duration: 0.46, stagger: 0.075, ease: 'power2.out' },
            at + 0.38,
          );
          storyTimeline.to(previous, { autoAlpha: 0, duration: 0.01 }, at + 0.82);
          storyTimeline.to('.story-progress-fill', {
            scaleX: (index + 2) / storySlides.length,
            duration: 0.55,
            ease: 'none',
          }, at + 0.18);
          storyTimeline.set('.story-current', { textContent: String(index + 2).padStart(2, '0') }, at + 0.18);
        });
      }
    }, root);

    // The page reserves image and storytelling dimensions in CSS before paint.
    // Refresh measurements after fonts and images are ready without injecting layout.
    const refreshAfterAssets = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refreshAfterAssets);
    window.addEventListener('load', refreshAfterAssets, { once: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('load', refreshAfterAssets);
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  const navTo = (id: string) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };
  const submitInquiry = async (e: FormEvent) => {
    e.preventDefault();
    const body = `Xin chào Thềm!\nTên: ${form.name}\nĐiện thoại: ${form.phone}\nNhận phòng: ${form.checkin}\nTrả phòng: ${form.checkout}\nSố khách: ${form.guests}\nLoại phòng: ${form.room}\nGhi chú: ${form.message}`;
    window.open('https://www.facebook.com/them.dalat', '_blank', 'noopener,noreferrer');
    if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(body); }
    setSubmitted(true);
  };

  return <div ref={root}>
    <div className="topline"><span>ĐÀ LẠT · VIỆT NAM</span><span>A PLACE TO SLOW DOWN</span><span>EST. THỀM</span></div>
    <header className="header">
      <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); navTo('top'); }}>Thềm<span>®</span></a>
      <nav className="desktop-nav"><button onClick={() => navTo('story')}>Câu chuyện</button><button onClick={() => navTo('rooms')}>Không gian</button><button onClick={() => navTo('location')}>Vị trí</button></nav>
      <button className="header-cta" onClick={() => navTo('booking')}>ĐẶT PHÒNG <ArrowUpRight size={14}/></button>
      <button className="mobile-menu" aria-label="Mở menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    {menuOpen && <div className="mobile-panel"><button onClick={() => navTo('story')}>Câu chuyện</button><button onClick={() => navTo('rooms')}>Không gian</button><button onClick={() => navTo('location')}>Vị trí</button><button onClick={() => navTo('booking')}>Đặt phòng</button></div>}

    <main id="top">
      <section className="hero">
        <div className="hero-image"><img src={photos.hero} alt="Không gian nghỉ dưỡng ấm áp tại Thềm" width={1536} height={1024} fetchPriority="high" loading="eager" decoding="async"/><div className="hero-shade"/></div>
        <div className="hero-copy"><p className="eyebrow light">A LITTLE HOMESTAY IN DA LAT</p><h1>Thềm Homestay<br/><em>tại Đà Lạt.</em></h1><p className="hero-sub">Một khoảng dừng nhỏ, dành cho những ngày bạn muốn trở về với sự bình yên.</p><button className="round-link" onClick={() => navTo('story')} aria-label="Khám phá Thềm"><ArrowDown size={18}/></button></div>
        <div className="hero-bottom"><span>THỀM HOMESTAY</span><span>11°56' N — 108°26' E</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="intro section-pad" id="story">
        <div className="intro-mark" data-reveal>✳︎</div>
        <p className="eyebrow" data-reveal>WELCOME TO THỀM</p>
        <h2 data-reveal>Not just a place to stay.<br/><em>A place to feel at home.</em></h2>
        <div className="intro-bottom"><div className="intro-photo image-reveal"><img src={photos.story} alt="Nội thất ấm áp và tối giản" width={2400} height={1600} loading="lazy" decoding="async"/></div><div className="intro-text" data-reveal><p>Giữa nhịp sống chậm rãi của Đà Lạt, Thềm là một khoảng dừng nhỏ dành cho những ngày bạn muốn tạm gác lại mọi bộn bề.</p><p>Một nơi để trở về, nghỉ ngơi và tận hưởng những điều giản dị — một căn phòng ấm, một buổi sáng nhiều nắng, hay những câu chuyện kéo dài đến khuya.</p><button className="text-link" onClick={() => navTo('experience')}>KHÁM PHÁ THỀM <ArrowUpRight size={15}/></button></div></div>
      </section>

      <section className="green-story" id="experience">
        <div className="story-heading"><p className="eyebrow light">THE THỀM EXPERIENCE</p><h2>Find your own<br/><em>kind of quiet.</em></h2></div>
        <div className="story-pin">
          <div className="story-slides">
            <article className="story-slide">
              <div className="story-image"><img src={photos.morning} alt="Một buổi sáng chậm rãi tại Đà Lạt" width={1448} height={1086} loading="lazy" decoding="async"/></div>
              <div className="story-copy"><p className="eyebrow light">01 — SLOW MORNINGS</p><h3>Let the day<br/>begin gently.</h3><p>Những buổi sáng Đà Lạt dịu dàng, một tách cà phê và chút nắng len qua ô cửa. Không cần vội vàng đi đâu cả.</p></div>
            </article>
            <article className="story-slide">
              <div className="story-image"><img src={photos.gathering} alt="Không gian sinh hoạt chung tại Thềm" width={1536} height={2048} loading="lazy" decoding="async"/></div>
              <div className="story-copy"><p className="eyebrow light">02 — A PLACE TO GATHER</p><h3>Good moments<br/>live here.</h3><p>Không gian để cùng nhau nấu ăn, trò chuyện và lưu giữ những khoảnh khắc đáng nhớ bên những người thân thương.</p></div>
            </article>
            <article className="story-slide">
              <div className="story-image"><img src={photos.dalat} alt="Thiên nhiên Đà Lạt" width={1448} height={1086} loading="lazy" decoding="async"/></div>
              <div className="story-copy"><p className="eyebrow light">03 — THE DA LAT FEELING</p><h3>Stay a little<br/>closer to nature.</h3><p>Để cảm nhận Đà Lạt theo cách riêng, chậm rãi và gần gũi hơn. Một chuyến đi không cần lịch trình quá dày.</p></div>
            </article>
            <div className="story-counter" aria-label="Story progress"><span className="story-current">01</span><i><b className="story-progress-fill"/></i><span>03</span></div>
          </div>
        </div>
      </section>

      <section className="rooms section-pad" id="rooms">
        <div className="section-kicker"><p className="eyebrow" data-reveal>THE ROOMS</p><span className="eyebrow" data-reveal>01 — 05 / FIVE SPACES</span></div>
        <div className="rooms-title"><h2 data-reveal>Five rooms.<br/><em>One feeling of home.</em></h2><p data-reveal>Mỗi căn phòng là một góc nhỏ riêng tư, được chuẩn bị để bạn có thể nghỉ ngơi theo cách mình thích.</p></div>
        <div className="room-grid">{rooms.map((room, i) => <article className={`room-card room-${i + 1}`} key={room.id}><RoomPhoto images={room.images} alt={`${room.type} tại Thềm`} number={room.number} onOpen={() => { window.location.href = `/rooms/${room.id}`; }}/><div className="room-meta"><div><p className="eyebrow">{room.type} · {room.capacity}</p><h3><a href={`/rooms/${room.id}`}>{room.name}</a></h3></div><span className="room-price">{room.priceLabel}</span></div><p className="room-description">{room.description}</p><a className="room-discover" href={`/rooms/${room.id}`}>KHÁM PHÁ PHÒNG <ArrowUpRight size={14}/></a></article>)}</div>
        <div className="whole-house" data-reveal><div><p className="eyebrow light">TRAVEL TOGETHER</p><h3>Make the whole house<br/><em>your own.</em></h3></div><div><p>Đi cùng gia đình hay hội bạn thân? Thềm cũng có lựa chọn thuê nguyên căn để mọi người tận hưởng trọn vẹn khoảng thời gian bên nhau.</p><button className="text-link light-link" onClick={() => { setForm({ ...form, room: 'Thuê nguyên căn' }); navTo('booking'); }}>HỎI THUÊ NGUYÊN CĂN <ArrowUpRight size={15}/></button></div></div>
      </section>

      <section className="details section-pad" id="details"><div className="details-head"><p className="eyebrow" data-reveal>THE LITTLE DETAILS</p><h2 data-reveal>Thoughtfully simple.<br/><em>Comfortably yours.</em></h2></div><div className="details-grid"><div className="detail-image image-reveal"><img src={photos.detail} alt="Chi tiết nội thất" width={1600} height={1200} loading="lazy" decoding="async"/></div><div className="detail-list" data-reveal><div><span>01</span><p>Không gian nghỉ ngơi riêng tư</p></div><div><span>02</span><p>Khu vực sinh hoạt chung</p></div><div><span>03</span><p>Phù hợp cho cặp đôi, gia đình và nhóm bạn</p></div><div><span>04</span><p>Hỗ trợ đặt phòng lẻ hoặc nguyên căn</p></div></div></div></section>

      <section className="gallery"><div className="gallery-intro"><p className="eyebrow" data-reveal>MOMENTS AT THỀM</p><h2 data-reveal>Little things,<br/><em>lovely memories.</em></h2></div><div className="gallery-grid"><img className="g-one" src={photos.outside} alt="Kiến trúc và không gian" width={1800} height={1200} loading="lazy" decoding="async"/><img className="g-two" src={photos.story} alt="Không gian nội thất" width={2400} height={1600} loading="lazy" decoding="async"/><img className="g-three" src={photos.morning} alt="Một góc cà phê" width={1448} height={1086} loading="lazy" decoding="async"/></div></section>

      <section className="location section-pad" id="location"><div className="location-image image-reveal"><img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1900&q=85" alt="Cảnh quan núi rừng" width={1900} height={1267} loading="lazy" decoding="async"/></div><div className="location-copy"><p className="eyebrow" data-reveal>FIND YOUR WAY TO THỀM</p><h2 data-reveal>Somewhere in<br/><em>Da Lat.</em></h2><div className="location-bottom" data-reveal><p>Thềm nằm cách trung tâm Đà Lạt khoảng 4 km — đủ gần để khám phá phố, đủ xa để tận hưởng một nhịp nghỉ ngơi yên tĩnh.</p><p className="location-address">ĐÀ LẠT, LÂM ĐỒNG<br/>VIỆT NAM</p><button className="text-link" onClick={() => window.open('https://maps.google.com/?q=Da+Lat+Vietnam', '_blank')}>MỞ BẢN ĐỒ <ArrowUpRight size={15}/></button></div></div></section>

      <section className="faq section-pad"><div className="faq-heading"><p className="eyebrow" data-reveal>GOOD TO KNOW</p><h2 data-reveal>A clear first read<br/><em>for your stay.</em></h2></div><div className="faq-list">{faqs.map(([q, a], i) => <div className="faq-item" key={q}><button onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{q}</span>{openFaq === i ? <Minus size={17}/> : <Plus size={17}/>}</button><div className={`faq-answer ${openFaq === i ? 'open' : ''}`}><p>{a}</p></div></div>)}</div></section>

      <section className="booking" id="booking"><div className="booking-image"><img src={photos.outside} alt="Không gian nghỉ dưỡng tại Đà Lạt" width={1800} height={1200} loading="lazy" decoding="async"/></div><div className="booking-panel"><p className="eyebrow light">START YOUR STAY</p><h2>A little stay.<br/><em>A lasting memory.</em></h2><p className="booking-lead">Kể Thềm nghe một chút về chuyến đi của bạn. Tụi mình sẽ hỗ trợ tìm không gian phù hợp nhất.</p>{submitted ? <div className="success-note">Thông tin chuyến đi đã được sao chép (nếu trình duyệt cho phép). Thềm đã mở Facebook — bạn chỉ cần dán nội dung vào tin nhắn để tụi mình hỗ trợ nhé.</div> : <form onSubmit={submitInquiry}><div className="form-row"><label>HỌ VÀ TÊN<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Tên của bạn"/></label><label>SỐ ĐIỆN THOẠI<input required value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} placeholder="09xx xxx xxx"/></label></div><div className="form-row"><label>NGÀY NHẬN PHÒNG<input type="date" value={form.checkin} onChange={e => setForm({...form, checkin:e.target.value})}/></label><label>NGÀY TRẢ PHÒNG<input type="date" value={form.checkout} onChange={e => setForm({...form, checkout:e.target.value})}/></label></div><div className="form-row"><label>SỐ KHÁCH<select value={form.guests} onChange={e => setForm({...form, guests:e.target.value})}><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6+</option></select></label><label>LOẠI PHÒNG<select value={form.room} onChange={e => setForm({...form, room:e.target.value})}><option>Chưa chọn</option>{rooms.map(r => <option key={r.id}>{r.number} — {r.name} ({r.type})</option>)}<option>Thuê nguyên căn</option></select></label></div><label className="full-label">LỜI NHẮN<textarea rows={2} value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="Bạn có điều gì muốn Thềm biết thêm?"/></label><button className="submit-btn" type="submit">GỬI YÊU CẦU <ArrowUpRight size={16}/></button><p className="form-note">Đây là yêu cầu tư vấn, chưa phải xác nhận đặt phòng.</p></form>}</div></section>
    </main>

    <footer className="footer"><div className="footer-top"><a className="footer-brand" href="#top">Thềm<span>®</span></a><p>A LITTLE SPACE<br/>TO SLOW DOWN.</p><div className="footer-links"><a href="https://www.facebook.com/them.dalat" target="_blank" rel="noreferrer"><Facebook size={15}/> FACEBOOK</a><a href="#booking"><Instagram size={15}/> INSTAGRAM</a></div></div><div className="footer-bottom"><span>ĐÀ LẠT · VIỆT NAM</span><span>© THỀM HOMESTAY</span><button onClick={() => navTo('top')}>BACK TO TOP ↑</button></div></footer>
  </div>;
}

type AppProps = {
  /** The URL is passed by the prerender script; the browser supplies it at runtime. */
  url?: string;
};

export default function App({ url }: AppProps = {}) {
  const currentUrl = url ?? (
    typeof window !== 'undefined'
      ? `${window.location.pathname}${window.location.search}`
      : '/'
  );
  const parsedUrl = new URL(currentUrl, 'https://themhomestay.com');
  const match = parsedUrl.pathname.match(/^\/rooms\/([^/]+)\/?$/);

  if (match) {
    const room = rooms.find((item) => item.id === decodeURIComponent(match[1]));
    return room ? <RoomDetailPage room={room} /> : <main className="room-not-found"><p className="eyebrow">THỀM HOMESTAY</p><h1>Room not found.</h1><a className="text-link" href="/#rooms">QUAY LẠI DANH SÁCH PHÒNG <ArrowUpRight size={14}/></a></main>;
  }

  return <HomePage search={parsedUrl.search} />;
}
