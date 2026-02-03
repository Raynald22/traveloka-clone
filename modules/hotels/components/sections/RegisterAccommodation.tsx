import Image from "next/image";

export default function RegisterAccommodation() {
  return (
    <section className="space-y-4 py-12 border-y border-gray-300">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8">
          <div>
            <h2 className="text-2xl font-bold font-bold mb-4">
              Register Your Accommodation
            </h2>
            <p className="text-sm font-medium">Reach millions of potential guests and transform your business with us.</p>
          </div>

          <div>
              <Image
                src="https://ik.imagekit.io/tvlk/image/imageResource/2020/01/24/1579840685837-76cf8c0f1f54757df1c8a7a5ec3d0811.jpeg?tr=dpr-2,h-180,q-75,w-448"
                alt="Register Accommodation"
                width={450}
                height={180}
                className="w-full h-auto rounded-md overflow-hidden object-cover"
              />
          </div>
        </div>
      </div>
    </section>
  );
}