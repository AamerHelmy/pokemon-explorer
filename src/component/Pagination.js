export function Pagination({ offset, limit, totalCount }) {
    const currentPage = Math.floor(offset / limit) + 1;
    const totalPages = Math.ceil(totalCount / limit);

    const renderPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 6;

        if (totalPages <= maxVisiblePages) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Always show first page
            pages.push(1);

            if (currentPage > 4) {
                pages.push('...');
            }

            // Show pages around current
            let start = Math.max(2, currentPage - 1);
            let end = Math.min(totalPages - 1, currentPage + 1);

            // Adjust if at start or end
            if (currentPage <= 4) {
                end = 5;
            }
            if (currentPage >= totalPages - 2) {
                start = totalPages - 3;
            }

            for (let i = start; i <= end; i++) {
                pages.push(i);
            }

            if (currentPage < totalPages - 3) {
                pages.push('...');
            }

            // Always show last page
            pages.push(totalPages);
        }

        return pages.map(page => {
            if (page === '...') {
                return /* html */`<span class="w-8 h-8 flex items-center justify-center">...</span>`;
            }
            const isActive = page === currentPage;
            return /* html */`
                <button onclick="window.dispatchEvent(new CustomEvent('change-page', { detail: ${page} }))"
                        class="w-8 h-8 flex items-center justify-center rounded-full transition-colors ${isActive ? 'bg-green-500/40 font-bold' : 'hover:bg-white/20'}">
                    ${page}
                </button>
            `;
        }).join('');
    };

    return /* html */`
        <div class="flex items-center space-x-2 text-gray-700 font-medium select-none">
            <button onclick="window.dispatchEvent(new CustomEvent('prev-page'))" 
                    class="p-2 hover:bg-white/20 rounded-full disabled:opacity-50" ${offset === 0 ? 'disabled' : ''}>
                &lt;
            </button>
            
            <div class="flex space-x-1">
                ${renderPageNumbers()}
            </div>

            <button onclick="window.dispatchEvent(new CustomEvent('next-page'))" 
                    class="p-2 hover:bg-white/20 rounded-full disabled:opacity-50" ${offset + limit >= totalCount ? 'disabled' : ''}>
                &gt;
            </button>
        </div>
    `;
}
