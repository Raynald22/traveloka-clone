import React from 'react'
import { ArticleSectionProps } from '../../modules/trains/models/article-section-props.type'

export default function Articles({title, content}: ArticleSectionProps) {
  return (
    <section className="w-4/5 mx-auto px-4 text-center pb-12 pt-4">
      <h2 className="mb-10 text-2xl leading-relaxed font-bold text-gray-500">
        {title}
      </h2>

      <div className="mt-4 text-lg leading-loose font-light text-gray-700 px-1">
        {content}
      </div>
    </section>
  )
}

