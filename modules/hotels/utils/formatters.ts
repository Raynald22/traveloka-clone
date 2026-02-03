/**
 * Format a number amount to Indonesian Rupiah currency format
 * @param amount - The amount as a string
 * @returns Formatted price string (e.g., "Rp 499.999")
 */
export const formatPrice = (amount: string): string => {
    const num = parseInt(amount);
    return `Rp ${num.toLocaleString("id-ID")}`;
};

/**
 * Format review count to abbreviated format
 * @param count - The review count as a string
 * @returns Formatted count (e.g., "21K" for 21000, or original count if < 1000)
 */
export const formatReviewCount = (count: string): string => {
    const num = parseInt(count);
    if (num >= 1000) {
        return `${Math.floor(num / 1000)}K`;
    }
    return count;
};
