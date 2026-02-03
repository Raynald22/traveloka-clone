import PartnerSection from "./ui/PartnerSection";

const paymentPartners = [
  {
    name: "BCA",
    logo: "https://ik.imagekit.io/tvlk/image/imageResource/2025/05/28/1748422264501-dbbcf9aeda1c35f7a886f73723da9f78.webp?tr=dpr-2,q-75,w-88",
  },
  {
    name: "Mandiri",
    logo: "https://ik.imagekit.io/tvlk/image/imageResource/2025/05/28/1748421580122-c19c066b490223904fa2cf6ca8d305e2.png?tr=dpr-2,q-75,w-88",
  },
  { name: "BNI", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2025/05/28/1748421585802-fe7b0e673195261ab2d8c5bb4b501ee8.png?tr=dpr-2,q-75,w-88" },
  { name: "BRI", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2025/05/28/1748421592211-0da181d86b836ca6446ce327d0eb08bd.png?tr=dpr-2,q-75,w-88" },
  { name: "Visa", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2025/05/28/1748421623609-f56793cf31192395d85c0853c14f12e5.png?tr=dpr-2,q-75,w-88" },
  { name: "Master Card", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2025/05/28/1748421659078-c57a90d49340cfaf81a3d03948dea7f7.png?tr=dpr-2,q-75,w-88" },
  { name: "ATM Bersama", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2025/05/28/1748421664621-726a51a8b5d9b56e33e2edc67fcce31a.png?tr=dpr-2,q-75,w-88" },
  { name: "Alto", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2025/05/28/1748421669948-a1aad64466d696ef72cdbdf948817128.png?tr=dpr-2,q-75,w-88" },
  { name: "Prima", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2025/05/28/1748421677027-9a9e7ff0fbe4b680d895f2e1e088a609.png?tr=dpr-2,q-75,w-88" },
  { name: "Alfamart", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2025/05/28/1748421681867-f2c57121618b4277fce3ed21ff45efa0.png?tr=dpr-2,q-75,w-88" },
  { name: "Indomart", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2025/05/28/1748421687745-e556117b2c91fed61040396b2189912d.png?tr=dpr-2,q-75,w-88" },
  { name: "Mandiri Clickpay", logo: "https://ik.imagekit.io/tvlk/image/imageResource/2025/05/28/1748421788124-04b75a7a79b90a171bff8b34647344f4.png?tr=dpr-2,q-75,w-88" },
];

export default function PaymentPartners() {
  return (
    <PartnerSection
      title="Payment Partners"
      description="We are partnering with leading payment providers to ensure every transaction is smooth, secure, and hassle-free."
      partners={paymentPartners}
    //   columns={5}
      className="bg-white py-14 border-y border-gray-300"
    />
  );
}
