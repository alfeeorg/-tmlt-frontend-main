import { useGeoStore } from '/stores/useGeoStore'

export default function loadGeo() {
    const userInfo = useGeoStore()
    userInfo.getGeo()
}