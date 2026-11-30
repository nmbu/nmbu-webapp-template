type PageItem = number | "ellipsis"

interface GetPagesOptions {
  totalPages: number
  currentPage: number
  siblingCount?: number
}

export function getPaginationPages({
  totalPages,
  currentPage,
  siblingCount = 1
}: GetPagesOptions): PageItem[] {
  if (totalPages <= 1) return []

  const pages: PageItem[] = []
  const firstPage = 1
  const lastPage = totalPages

  const leftSibling = Math.max(currentPage - siblingCount, 2)
  const rightSibling = Math.min(currentPage + siblingCount, totalPages - 1)

  pages.push(firstPage)

  if (leftSibling > 2) {
    pages.push("ellipsis")
  }

  for (let i = leftSibling; i <= rightSibling; i++) {
    pages.push(i)
  }

  if (rightSibling < totalPages - 1) {
    pages.push("ellipsis")
  }

  if (totalPages > 1) {
    pages.push(lastPage)
  }

  return pages
}
