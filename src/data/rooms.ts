export type Room = {
  id: string;
  number: string;
  name: string;
  type: string;
  capacity: string;
  priceLabel: string;
  description: string;
  /** Add as many room photos as needed. They rotate automatically every 2.6 seconds. */
  images: string[];
  /** Optional local MP4/WebM path, e.g. /videos/rooms/room-01.mp4 */
  video?: string;
  /** Optional factual details; leave blank until confirmed by the homestay. */
  roomSize?: string;
  bed?: string;
  amenities?: string[];
};

// Edit this file to update room details, prices, photos, and videos.
// - priceLabel: e.g. '600.000đ / đêm' (currently 'Liên hệ' until rates are confirmed).
// - images: add as many local files as needed, e.g. '/images/rooms/room-01-01.webp'.
// - video: optional local MP4/WebM path, e.g. '/videos/rooms/room-01.mp4'.
// - roomSize, bed, amenities: add only details confirmed by the homestay.
export const rooms: Room[] = [
  {
    id: 'room-01',
    number: '01',
    name: 'Phòng Đôi 1',
    type: 'Double room',
    capacity: '2 guests',
    priceLabel: 'Liên hệ',
    description: 'Một khoảng nghỉ ấm áp dành cho hai người, nơi những buổi sáng bắt đầu thật chậm.',
    images: [
      '/images/rooms/room-01-01.webp',
      '/images/rooms/room-01-02.webp',
    ],
    video: '/videos/rooms/room-01.mp4',
  },
  {
    id: 'room-02',
    number: '02',
    name: 'Phòng Đôi 2',
    type: 'Double room',
    capacity: '2 guests',
    priceLabel: 'Liên hệ',
    description: 'Ánh sáng dịu dàng, chất liệu mộc mạc và cảm giác thân thuộc như ở nhà.',
    images: [
      '/images/rooms/room-02-01.webp',
      '/images/rooms/room-02-02.webp',
      '/images/rooms/room-02-03.webp',
    ],
  },
  {
    id: 'room-03',
    number: '03',
    name: 'Phòng Đơn 1',
    type: 'Single room',
    capacity: '1–2 guests',
    priceLabel: 'Liên hệ',
    description: 'Một góc riêng vừa đủ để nghỉ ngơi sau một ngày rong ruổi Đà Lạt.',
    images: [
      '/images/rooms/room-03-01.webp',
    ],
  },
  {
    id: 'room-04',
    number: '04',
    name: 'Phòng Đơn 2',
    type: 'Single room',
    capacity: '1–2 guests',
    priceLabel: 'Liên hệ',
    description: 'Gọn gàng, yên tĩnh và dành cho những ngày bạn muốn sống chậm hơn.',
    images: [
      '/images/rooms/room-04-01.webp',
      '/images/rooms/room-04-02.webp',
    ],
  },
  {
    id: 'room-05',
    number: '05',
    name: 'Phòng Đơn 3',
    type: 'Small single room',
    capacity: '1 guest',
    priceLabel: 'Liên hệ',
    description: 'Nhỏ xinh và riêng tư — một chốn dừng chân nhẹ nhàng giữa phố núi.',
    images: [
      '/images/rooms/room-05-01.webp',
      '/images/rooms/room-05-02.webp',
    ],
  },
];
