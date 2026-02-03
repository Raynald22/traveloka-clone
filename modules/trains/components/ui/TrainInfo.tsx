import React, { ReactNode } from 'react'
import { ArticleInfo } from '../../models/train.types';

type TrainInfoProps = {
  trainName: string;
  price: number;
  psAdult: string;
  psInfant?: string;
  articleInfo?: ArticleInfo[]
};

export default function TrainInfo({trainName, price, psAdult, psInfant, articleInfo}: TrainInfoProps) {
  return (
    <div className="px-4 py-4 bg-[#fafcff] rounded-b-[10px] space-y-3">
          {/* Price Detail */}
          <p className="font-semibold text-base text-[#242628] leading-5">
            Price Details
          </p>
          <div>
            <div className="flex justify-between font-medium text-sm text-[#03121A] mb-2">
              <p>
                {trainName} (Adult) x{psAdult}
              </p>
              <p>Rp {(parseInt(psAdult) * price).toLocaleString("id-ID")}</p>
            </div>
            <div className="flex justify-between font-medium text-sm text-[#03121A] mb-2">
              <p>
                {trainName} (Infant) x{psInfant}
              </p>
              <p>Rp {(0 * price).toLocaleString("id-ID")}</p>
            </div>
            <hr className="mt-6 border-0 border-t border-[#cdd0d1]" />
            <div className="flex justify-between font-bold text-sm text-[#03121A] leading-4 pt-4 mb-2">
              <h4>Total Price</h4>
              <h4>Rp {(parseInt(psAdult) * price).toLocaleString("id-ID")}</h4>
            </div>
          </div>
          <hr className="mt-4 border-0 border-t border-[#cdd0d1]" />
          <p className="font-semibold text-base text-[#242628] leading-5">
            Important Information
          </p>


          {articleInfo?.map((info, index) => (
            <div className="text-sm text-[#03121A]" key={index}>
                <p className="font-bold mb-[14px]">{info.title}</p>
                <div className="font-medium">{info.content}</div>
            </div>
          ))}
          
        </div>
  )
}
