import PartnerSection from "./ui/PartnerSection";

const hotelPartners = [
  {
    name: "Accor",
    logo: "https://ik.imagekit.io/tvlk/image/imageResource/2025/11/04/1762228177242-b7498dcc29f3c4d66c3ffd873b4e93fa.png?tr=dpr-2,q-75,w-88",
  },
    {
    name: "Archipelago",
    logo: "https://ik.imagekit.io/tvlk/image/imageResource/2021/03/25/1616640924380-be177f16fba6c0e985730291f4142fb7.png?tr=dpr-2,q-75,w-88",
  },
  { name: "Artotel", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2020/07/08/1594188148552-a265f6877e3591ff2565660931e82ff9.png?tr=dpr-2,q-75,w-88" },
  { name: "Azana", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2018/05/16/1526447305715-39cd02b9a1170cb998b412124fbcc174.png?tr=dpr-2,q-75,w-88" },
  { name: "Best Western", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2017/08/08/1502200504771-e473aff54d53ef182832d621fdcc281a.png?tr=dpr-2,q-75,w-88" },
  { name: "Prima", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2019/10/03/1570090378808-d4a33d785bbfdba0dd1a17e70d2de172.png?tr=dpr-2,q-75,w-88" },
  { name: "DHM", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2017/08/08/1502200512016-d376a18189caea665cbbd2cb16711cf6.png?tr=dpr-2,q-75,w-88" },
  { name: "Golden Tulip", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2017/11/01/1509514042595-dbdf4fa8474f6ebc212a7bea12754e52.png?tr=dpr-2,q-75,w-88" },
  { name: "Horison", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2017/08/08/1502200528634-c5716b9a02bc05fca4c4168b52d6e72e.png?tr=dpr-2,q-75,w-88" },
  { name: "IHG", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2021/05/07/1620366884589-06eff1f6ece9ddd93fe4d358b3222327.png?tr=dpr-2,q-75,w-88" },
  { name: "Intiwhiz", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2017/08/08/1502200533888-3776439c20f3ddf8c772a3d1a70467ff.png?tr=dpr-2,q-75,w-88" }, 
  { name: "Kagum", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2017/08/08/1502200544707-b5b4afa08e13a10a2a9113e28bc58d55.png?tr=dpr-2,q-75,w-88" },
];

export default function HotelPartners() {
  return (
    <PartnerSection
      title="Hotel Partners"
      subtitle="Domestic & International Hotel Partners"
      description="We are partnering with trusted hotel chains around the world to offer you a comfortable and reliable stay, wherever you go."
      partners={hotelPartners}
    //   columns={5}
      className="bg-white"
    />
  );
}
