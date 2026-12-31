import img1 from '../assets/service/hair-braiding.webp'
import img2 from '../assets/service/wig-installation.webp'
import img3 from '../assets/service/hair-treatment.webp'
import img4 from '../assets/service/hair-styling.webp'
import img5 from '../assets/service/hair-colouring.webp'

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
      {
        id: 103,
        name: "Cornrows",
        price: 10000,
        duration: "2 hours",
      },
      {
        id: 104,
        name: "Bohemian Braids",
        price: 30000,
        duration: "5 hours",
      },
      {
        id: 105,
        name: "Ghana Weaving",
        price: 15000,
        duration: "2 hours",
      },
    ],
  },
  {
    id: 2,
    title: "Wig Installation",
    description: "Beautiful braiding styles with love and luxury. Select any product of your choice.",
    image: img2,
    subServices: [
      {
        id: 201,
        name: "Closure Wig Installation",
        price: 15000,
        duration: "1.5 hours",
      },
      {
        id: 202,
        name: "Frontal Wig Installation",
        price: 20000,
        duration: "2 hours",
      },
      {
        id: 203,
        name: "Wig Customization",
        price: 12000,
        duration: "1 hours",
      },
      {
        id: 204,
        name: "Wig Revamping",
        price: 18000,
        duration: "2 hours",
      },
    ],
  },
  {
    id: 3,
    title: "Hair Treatment",
    description: "Beautiful braiding styles with love and luxury. Select any product of your choice.",
    image: img3,
    subServices: [
      {
        id: 301,
        name: "Deep Conditioning",
        price: 8000,
        duration: "45 minutes",
      },
      {
        id: 302,
        name: "Protein Treatment",
        price: 12000,
        duration: "1 hours",
      },
      {
        id: 303,
        name: "Scalp Treatment",
        price: 10000,
        duration: "1 hours",
      },
      {
        id: 304,
        name: "Hair Repair Treatment",
        price: 15000,
        duration: "1 hours",
      },
    ],
  },
  {
    id: 4,
    title: "Hair Styling",
    description: "Beautiful braiding styles with love and luxury. Select any product of your choice.",
    image: img4,
    subServices: [
      {
        id: 401,
        name: "Silk Press",
        price: 15000,
        duration: "1.5 hours",
      },
      {
        id: 402,
        name: "Blowout",
        price: 8000,
        duration: "45 minutes",
      },
      {
        id: 403,
        name: "Ponytail Styling",
        price: 12000,
        duration: "1 hours",
      },
      {
        id: 404,
        name: "Special Occasion Styling",
        price: 20000,
        duration: "1.5 hours",
      },
    ],
  },
  {
    id: 5,
    title: "Hair Colouring",
    description: "Beautiful braiding styles with love and luxury. Select any product of your choice.",
    image: img5,
    subServices: [
      {
        id: 501,
        name: "Full Hair Colour",
        price: 20000,
        duration: "2 hours",
      },
      {
        id: 502,
        name: "Highlights",
        price: 25000,
        duration: "2.5 hours",
      },
      {
        id: 503,
        name: "Ombre Colour",
        price: 30000,
        duration: "3 hours",
      },
      {
        id: 504,
        name: "Root Touch-up",
        price: 10000,
        duration: "1 hours",
      },
    ],
  },
];

export default services