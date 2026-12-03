import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Play, X } from 'lucide-react';
import type { Room } from './data/rooms';

type Props = { room: Room };

export default function RoomDetailPage({ room }: Props) {
  const [activeImage, setActiveImage] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const images = room.images.filter(Boolean);
  const currentImage = images[activeImage] || images[0];
  const details = [
    { label: 'Loại phòng', value: room.type },
    { label: 'Sức chứa', value: room.capacity },
    ...(room.roomSize ? [{ label: 'Diện tích', value: room.roomSize }] : []),
    ...(room.bed ? [{ label: 'Giường', value: room.bed }] : []),
  ];

  return (
    <main className="room-detail-page">
      <div className="topline"><span>ĐÀ LẠT · VIỆT NAM</span><span>A PLACE TO SLOW DOWN</span><span>EST. THỀM</span></div>
      <header className="header room-detail-header">
        <a className="brand" href="/">thềm<span>®</span></a>
        <nav className="desktop-nav"><a href="/#story">Câu chuyện</a><a href="/#rooms">Không gian</a><a href="/#location">Vị trí</a></nav>
        <a className="header-cta" href={`/?room=${room.id}#booking`}>ĐẶT PHÒNG <ArrowUpRight size={14}/></a>
      </header>

      <section className="room-detail-hero">
        <a className="back-link" href="/#rooms"><ArrowLeft size={14}/> TẤT CẢ CÁC PHÒNG</a>
        <div className="room-detail-heading">
          <p className="eyebrow">THE ROOMS · {room.number} / 05</p>
          <h1>{room.name}<br/><em>at Thềm.</em></h1>
          <p>{room.description}</p>
        </div>
        <div className="room-detail-price"><span>GIÁ PHÒNG</span><strong>{room.priceLabel}</strong><a href={`/?room=${room.id}#booking`}>GỬI YÊU CẦU <ArrowUpRight size={14}/></a></div>
      </section>

      <section className="room-detail-gallery" aria-label="Hình ảnh phòng">
        <button className="room-detail-main-image" onClick={() => setLightboxOpen(true)} aria-label="Phóng to ảnh phòng">
          {currentImage ? <img src={currentImage} alt={`${room.name} tại Thềm`} /> : <div className="room-media-placeholder">Ảnh phòng sẽ được cập nhật</div>}
          <span className="gallery-image-count">{String(activeImage + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
        </button>
        <div className="room-detail-thumbnails">
          {images.map((image, index) => (
            <button key={`${image}-${index}`} className={index === activeImage ? 'is-selected' : ''} onClick={() => setActiveImage(index)} aria-label={`Xem ảnh ${index + 1}`}>
              <img src={image} alt={`${room.name} — góc ${index + 1}`} loading="lazy" />
            </button>
          ))}
          {images.length === 0 && <p>Ảnh phòng sẽ được cập nhật.</p>}
        </div>
      </section>

      <section className="room-detail-content">
        <div className="room-detail-intro">
          <p className="eyebrow">A PLACE TO REST</p>
          <h2>A little room<br/><em>to feel at home.</em></h2>
          <p>{room.description}</p>
        </div>
        <div className="room-facts">
          <p className="eyebrow">ROOM INFORMATION</p>
          {details.map((item, index) => <div className="room-fact" key={item.label}><span>{String(index + 1).padStart(2, '0')}</span><p>{item.label}</p><strong>{item.value}</strong></div>)}
          {room.amenities && room.amenities.length > 0 && <div className="room-amenities"><p className="eyebrow">AMENITIES</p><ul>{room.amenities.map((amenity) => <li key={amenity}><Check size={14}/>{amenity}</li>)}</ul></div>}
        </div>
      </section>

      <section className="room-video-section">
        <div className="room-video-heading"><p className="eyebrow light">TAKE A CLOSER LOOK</p><h2>See the room.<br/><em>Feel the stay.</em></h2></div>
        {room.video ? (
          <div className="room-video-frame"><video controls playsInline preload="metadata" poster={currentImage}><source src={room.video} type={room.video.endsWith('.webm') ? 'video/webm' : 'video/mp4'}/>Trình duyệt không hỗ trợ video.</video></div>
        ) : (
          <button className="room-video-placeholder" onClick={() => setVideoOpen(true)}>
            {currentImage && <img src={currentImage} alt="Video giới thiệu phòng" />}
            <span className="room-video-overlay"><i><Play size={19} fill="currentColor"/></i><b>ROOM FILM</b><small>Video giới thiệu phòng sẽ được cập nhật</small></span>
          </button>
        )}
      </section>

      <section className="room-detail-cta">
        <div><p className="eyebrow light">YOUR STAY AT THỀM</p><h2>Make this room<br/><em>your little retreat.</em></h2></div>
        <div><p>Giá và tình trạng phòng có thể thay đổi theo ngày lưu trú. Gửi yêu cầu để Thềm tư vấn thông tin phù hợp với chuyến đi của bạn.</p><a className="room-cta-link" href={`/?room=${room.id}#booking`}>HỎI ĐẶT PHÒNG <ArrowUpRight size={15}/></a></div>
      </section>

      <footer className="footer room-detail-footer"><div className="footer-top"><a className="footer-brand" href="/">thềm<span>®</span></a><p>A LITTLE SPACE<br/>TO SLOW DOWN.</p><div className="footer-links"><a href="https://www.facebook.com/them.dalat" target="_blank" rel="noreferrer">FACEBOOK <ArrowUpRight size={14}/></a><a href="/#rooms">CÁC PHÒNG <ArrowUpRight size={14}/></a></div></div><div className="footer-bottom"><span>ĐÀ LẠT · VIỆT NAM</span><span>© THỀM HOMESTAY</span><a href="/#top">BACK TO HOME ↑</a></div></footer>

      {lightboxOpen && currentImage && <div className="room-lightbox" role="dialog" aria-modal="true" aria-label="Ảnh phòng phóng to" onClick={() => setLightboxOpen(false)}><button aria-label="Đóng ảnh"><X/></button><img src={currentImage} alt={`${room.name} tại Thềm`} /></div>}
      {videoOpen && <div className="room-video-notice" role="dialog" aria-modal="true" onClick={() => setVideoOpen(false)}><div onClick={(event) => event.stopPropagation()}><button aria-label="Đóng" onClick={() => setVideoOpen(false)}><X/></button><p className="eyebrow">ROOM FILM</p><h3>Video phòng sẽ sớm được cập nhật.</h3><p>Khi có video, thêm đường dẫn vào trường <code>video</code> trong <code>src/data/rooms.ts</code>.</p></div></div>}
    </main>
  );
}
