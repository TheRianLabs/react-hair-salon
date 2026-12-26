import img1 from '../assets/service/first-service.webp'
import img2 from '../assets/service/second-service.webp'
import img3 from '../assets/service/images (7).webp'

const services = [
  {
    id: 1,
    title: "Hair Braiding",
    description: "Beautiful braiding styles with love and luxury. Select any product of your choice.",
    image: img1,
    subServices: [
      {
        id: 101,
        name: "Knotless Braids",
        price: 25000,
        duration: "4 hours",
      },
      {
        id: 102,
        name: "Box Braids",
        price: 20000,
        duration: "3 hours",
      },
    ],
  },
  {
    id: 2,
    title: "Hair Treatment",
    description: "Beautiful braiding styles with love and luxury. Select any product of your choice.",
    image: img2,
    subServices: [
      {
        id: 201,
        name: "Deep Cleaning",
        price: 25000,
        duration: "4 hours",
      },
      {
        id: 202,
        name: "Shallow Cleaning",
        price: 20000,
        duration: "3 hours",
      },
    ],
  },
  {
    id: 1,
    title: "Wig Installation",
    description: "Beautiful braiding styles with love and luxury. Select any product of your choice.",
    image: img3,
    subServices: [
      {
        id: 301,
        name: "Bone Straight",
        price: 25000,
        duration: "4 hours",
      },
      {
        id: 302,
        name: "Wig",
        price: 20000,
        duration: "3 hours",
      },
    ],
  },
];

export default services