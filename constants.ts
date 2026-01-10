
import { Product, Table, TableStatus, Zone } from './types';

export const ZONES: Zone[] = [
  { id: 1, name: "Sân thượng", details: "8 bàn • 3 khách", icon: "deck" },
  { id: 2, name: "Tầng 1 (VIP)", details: "12 bàn • 0 khách", icon: "door_front" },
  { id: 3, name: "Tầng trệt", details: "20 bàn • 15 khách", icon: "storefront" },
  { id: 4, name: "Sân vườn", details: "6 bàn • 2 khách", icon: "yard" },
];

export const TABLES: Table[] = [
  // Zone 1: Sân thượng
  { id: 1, name: "Bàn T01", status: TableStatus.OCCUPIED, zoneId: 1 },
  { id: 2, name: "Bàn T02", status: TableStatus.OCCUPIED, zoneId: 1 },
  { id: 3, name: "Bàn T03", status: TableStatus.EMPTY, zoneId: 1 },
  { id: 4, name: "Bàn T04", status: TableStatus.EMPTY, zoneId: 1 },
  { id: 5, name: "Bàn T05", status: TableStatus.OCCUPIED, zoneId: 1 },
  { id: 6, name: "Bàn T06", status: TableStatus.EMPTY, zoneId: 1 },
  
  // Zone 2: VIP
  { id: 7, name: "VIP 01", status: TableStatus.EMPTY, zoneId: 2 },
  { id: 8, name: "VIP 02", status: TableStatus.EMPTY, zoneId: 2 },
  { id: 9, name: "VIP 03", status: TableStatus.EMPTY, zoneId: 2 },

  // Zone 3: Tầng trệt
  { id: 10, name: "G 01", status: TableStatus.OCCUPIED, zoneId: 3 },
  { id: 11, name: "G 02", status: TableStatus.OCCUPIED, zoneId: 3 },
  { id: 12, name: "G 03", status: TableStatus.EMPTY, zoneId: 3 },
  { id: 13, name: "G 04", status: TableStatus.EMPTY, zoneId: 3 },

  // Zone 4: Sân vườn
  { id: 14, name: "S 01", status: TableStatus.EMPTY, zoneId: 4 },
  { id: 15, name: "S 02", status: TableStatus.EMPTY, zoneId: 4 },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Burger Phô Mai Đặc Biệt",
    desc: "Bò Angus nhập khẩu, phô mai cheddar, rau sống tươi",
    price: 125000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBm9T3F2JqQgun9pezfXBpSnPquN1RlmVxb3LulBf4Ih4Jt94KOmydjzdEFybDuyYRdYi50UMwkQfMwqAMzXYV1HSuF2Ij5br3fqVR8mp_GZclRHtxxySwfy-UY16UomWCKE1S-zQSs-Fx94z176a0-QXWwYfyaVeXqK5PV7t4K-DrVgp-pppqP9DZf12Ac_QOD5Xa7zhiM6jZUJQq5IV7dgubckzypo2oUNj10ihcgPZn-DwZuOOv3GGKCsG_8364_9bSqvLxggIk",
    category: 'food',
    isBestSeller: true
  },
  {
    id: 2,
    name: "Burger Bò Hai Tầng Khổng Lồ",
    desc: "Hai lớp bò nướng lửa hồng, hai lớp phô mai tan chảy",
    price: 145000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDyKmNsdho7EqT4UI3LHnlZvWW9_iMqQ7Sf8K4XrlpkJEWQJScpQVkKezJ9pMUAGFs0MjSTVdR8tr7XWCp8Rd_u1QRTQrmyMT3qBYS1ZfcbI0dbxT9qPvPVq84o_oFUYUbETYtZiOwAMm3fkO2BtpDEQgX31-zlCnDtAevMBSR-uZZuT8bmmglwqM6TwVbDxsloGrwmu7p3WOyk04iLmuFXtAeDGMS5VN9DpNAriIuxC1lsf0T3hVQo-OaDT8MxFTlSP18AkY8Ylog",
    category: 'food'
  },
  {
    id: 3,
    name: "Gà Rán Giòn Cay",
    desc: "Sốt mayo cay độc quyền, dưa chuột muối giòn",
    price: 110000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD51IxYEMwJC53fosh2OPrGMJu5mvI0h998MTftNV1zTXyAqwhQS9mTqcYKXhySbeK0sNBxkYjj6Imazw9z7MHUbUdlnYALBo5xE6gXD2E-eQ0vXRC8RslKl3KKLNsYllugupmb3FvPfSjqooVTRQklDgeCmQdMwq6OIvknvt6fePiTDv0gNbAzD4maE2qIbZVBMpP4dW-rBO9XVhzCsTAmzm4-oHz9X8u42V-7kLVvkrtOTk0C3GfS3Y2RVE6zRoedmh-dDaxgEMU",
    category: 'food'
  },
  {
    id: 4,
    name: "Khoai Tây Chiên (Size Lớn)",
    desc: "Chiên giòn, tẩm muối biển hoặc bột phô mai",
    price: 40000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCKf1crsuhWggC9ebYDZ3kEesRgySG7tdzCcsp9hAPXzjcG4Yf7at-7nNLo5Wrg0GuTRQThTKE2MVyAOLXgMUcmGEcZzkEpltIwcSW-vIIAndDpc4XhFliwfLP1zV6Kzaf4YjtW8Gp3IKlE8hGkTGkquAMG8RPvZGSak76lUod8GQjOFzuW9VTzsoXKvyE-GNPd3T1Q3ZdreOfFp6kNW7tOB00td26ZD_vToRok9LJ7HciPHM-yGhUb9Qaha1VNCVTewNG_PY-kY7o",
    category: 'food'
  },
  {
    id: 5,
    name: "Salad Caesar Truyền Thống",
    desc: "Xà lách Romaine, sốt caesar, bánh mì nướng bơ tỏi",
    price: 80000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJ6Kkbj0jGzUvMoUsZ5i6Oc6gjrVs8iVUcaAmJ0kkh93KghmaaKMdWfHHLRtWDRKzjfMxpG4_guKw93R0z5rdv79CqLOYhFCNKchxgScAvwjbcc84-xENo8sf9O0LQK8d0alNSArugfksLy5KGsVQ5Mz1UdCAx1qwN1uXv8C2AUcz8Y_4Mi6ihPeFutPY1IJrrl3wwaW5DQGoyjuVuMQDQT9z3puzvU3LVRne61Pf_6GzIXq5QVx7HOQPt8e2ho7Fu9GJnZfxf87A",
    category: 'food',
    isVegetarian: true
  },
  {
    id: 6,
    name: "Coca Zero",
    desc: "Giải khát không đường, 330ml",
    price: 30000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8byOS3910kR07vwReqRNVK1PlkAXrZhztXZ-xbJjnmwHuLacPAHk-lvGbd_VETVtrE_Ra26r0viOTtXE7D416i88BjabRVsWEWaOxjOnueXM3VLQT3u4v5NuF3GaWeyfUxI6sbhhefkSNT91FIK8Um50cwtCcCpSA8sqAPMfAqHvgKANlhp96Y_xfrjw2w790IbL284X5xd2HRlHM14Z9NZ5pIqZh-tKdr9_uG2LPMmKbcFF-5isawDKiJ8C-1_4OZBpQ2jhzDyM",
    category: 'drink'
  },
   {
    id: 7,
    name: "Trà Đào Cam Sả",
    desc: "Trà tươi ủ lạnh, đào miếng giòn, hương sả thơm lừng",
    price: 45000,
    image: "https://images.unsplash.com/photo-1546173159-315724a31696?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: 'drink'
  },
  {
    id: 8,
    name: "Cafe Sữa Đá",
    desc: "Cafe Robusta đậm đà, sữa đặc Ngôi Sao",
    price: 35000,
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    category: 'drink'
  }
];
