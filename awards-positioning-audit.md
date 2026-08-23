# Awards image positioning audit

The Awards & Challenges layout now keeps each competition on its own bounded grid row. The year and text occupy the reading columns, while each competition’s image pair or single proof occupies one dedicated image column with fixed row-contained height and `object-fit: contain`; the action icon remains in its own column.

At tablet and mobile widths, the image block moves below the corresponding competition text instead of sharing or overlapping the text row. Desktop and mobile captures show separated image blocks, preserved proportions, no visual overlap, and no page-level horizontal overflow. The content and assets were not changed.
