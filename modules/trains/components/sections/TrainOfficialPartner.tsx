import React from "react";
import kaiLogo from "../../../../assets/logos/kai.jpg";
import railinkLogo from "../../../../assets/logos/railink.jpeg";
import Image from "next/image";

export default function TrainOfficialPartner() {
  return (
    <>
      <div className="partner-container">
        <div className="partner-text px-3">
          <h2>Official Partner of KAI &amp; Railink</h2>
          <p>
            Whether it’s a trip to the airport or a cross-country adventure,
            book your train tickets hassle-free with us!
          </p>
        </div>

        <div className="partner-logos d-flex gap-2 px-3">
          <Image src={kaiLogo} alt="KAI Logo" />
          <Image src={railinkLogo} alt="Railink Logo" />
        </div>
        {/* </div> */}
      </div>

      <style>{`
                .partner-container {
                    width: 80%;
                    margin: 0 auto;
                    padding: 0 24px;
                    display: flex;
                    flex-warp: warp
                    align-items: center;
                    justify-content: space-between;
                }

                .partner-text h2 {
                    font-size: 24px;
                    font-weight: 700;
                    color: #0f172a;
                    margin-bottom: 16px;
                }

                .partner-text p {
                    font-size: 16px;
                    line-height: 1.6;
                    color: #475569;
                }

                .partner-logos {
                    display: flex;
                    align-items: center;
                    margin: 12px 0;
                }

                .partner-logos img {
                        object-fit: contain;
                    max-height: 72px;
                    max-width: 100%;
                }

                @media (max-width: 768px) {
                    .partner-container {
                        flex-direction: column;
                        text-align: center;
                    }

                    .partner-logos {
                        justify-content: center;
                    }
                }
        `}</style>
    </>
  );
}
