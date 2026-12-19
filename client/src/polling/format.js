export const cut = (str, max = 15) => 
    str.length > max ? str.slice(0, max) + '...' : str;

export const formatDate = (ts) => {
    const d = new Date(ts * 1000);
    const p = (n) => String(n).padStart(2, '0');
    return `${p(d.getHours())}:${p(d.getMinutes())} ${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()}`;
};