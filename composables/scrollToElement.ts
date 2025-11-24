// Скролл к элементу
export const scrollToElement = (element: string): void => {
    const elementId: HTMLElement | null = document.getElementById(element)
    
    if (elementId) {
        const yOffset: number = elementId.getBoundingClientRect().top + window.scrollY
        window.scrollTo({
            top: yOffset,
            behavior: 'smooth', // Плавный скролл
        })
    }
}