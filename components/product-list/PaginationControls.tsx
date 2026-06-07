"use client"

import { useRouter, useSearchParams } from "next/navigation";


interface PaginationControlsProps {
    currentPage: number,
    total: number,
    pageSize: number,
};

const PaginationControls = ({ currentPage = 2, pageSize, total }: PaginationControlsProps) => {

    const searchParams = useSearchParams()
    const router = useRouter()


    const totalPage = Math.ceil(total / pageSize)

    const goToPage = (pageNumber: number): void => {
        const params = new URLSearchParams(searchParams)
        params.set('page', pageNumber.toString())
        router.push(`?${params}`)

    }
   const getPageNumbers = (): (number | "...")[] => {
        if (totalPage <= 7) {
            return Array.from({ length: totalPage }, (_, i) => i + 1)
        }

        if (currentPage <= 4) {
            return [1, 2, 3, 4, 5, "...", totalPage]
        }

        if (currentPage >= totalPage - 3) {
            return [
                1,
                "...",
                totalPage - 4,
                totalPage - 3,
                totalPage - 2,
                totalPage - 1,
                totalPage,
            ]
        }

        return [
            1,
            "...",
            currentPage - 1,
            currentPage,
            currentPage + 1,
            "...",
            totalPage,
        ]
    }

    return (
        <div className="flex justify-between w-full">
              <span className="text-sm text-gray-500 w-full">
                نمایش {currentPage} از {totalPage}
            </span>
            <nav className="w-full flex " aria-label="ناوبری صفحات">
                <button aria-label="صفحه قبلی" disabled={currentPage === 1} onClick={() => goToPage(currentPage - 1)}>قبلی</button>
                {getPageNumbers().map((page, index) =>
                    page === "..." ? (
                        <span
                            key={`ellipsis-${index}`}
                            className="w-9 h-9 flex items-center justify-center text-sm text-gray-400"
                            aria-hidden="true"
                        >
                            ...
                        </span>
                    ) : (
                        <button
                            key={page}
                            onClick={() => goToPage(page as number)}
                            aria-label={`صفحه ${page}`}
                            aria-current={page === currentPage ? "page" : undefined}
                            className={`w-9 h-9 rounded-md border text-sm transition-colors
                                ${page === currentPage
                                    ? "bg-violet-600 border-violet-600 text-white font-medium"
                                    : "hover:bg-gray-100"
                                }`}
                        >
                            {page}
                        </button>
                    )
                )}
                <button aria-label="صفحه بعدی" disabled={currentPage === totalPage} onClick={() => goToPage(currentPage + 1)}>بعدی</button>
            </nav>
        </div>
    );
};

export default PaginationControls;
