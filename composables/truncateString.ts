export default function truncateString(str: any, maxLength: any) {
    if (str.length > maxLength) {
        return str.substring(0, maxLength) + '...'
    }
    return str
}