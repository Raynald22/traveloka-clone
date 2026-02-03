import React from 'react'

type DataColumn = {
  id: number;
  items: string[];
};

type DynamicColumnListProps = {
  dataColumns: DataColumn[]
  repeat: number
}

export default function DynamicColumnList({
    dataColumns,
    repeat
}: DynamicColumnListProps) {
  return (
    <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${repeat}, 1fr)`,
          gap: 40,
        }}
      >
        {dataColumns.map((column) => (
          <ul
            key={column.id}
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
            }}
          >
            {column.items.map((train) => (
              <li
                key={train}
                style={{
                  fontSize: 14,
                  color: "#666",
                  fontWeight: 500
                }}
              >
                {train}
              </li>
            ))}
          </ul>
        ))}
      </div>
  )
}
