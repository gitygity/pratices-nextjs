import { PropsWithChildren } from "react"

interface ListProductsLayoutProps {
    children: React.ReactNode,
    pagination: React.ReactNode,
    'infinite-scroll': React.ReactNode,
}
export default function ListProductsLayout({ children, "infinite-scroll":infiniteScroll, pagination }: ListProductsLayoutProps) {
    return <div className="flex flex-col bg-light-green">
        {children}
        <div className="flex gap-4">
            {pagination}
            {infiniteScroll}
        </div>
    </div>

}