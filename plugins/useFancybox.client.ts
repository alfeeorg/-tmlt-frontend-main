import { Fancybox } from "@fancyapps/ui"
import "@fancyapps/ui/dist/fancybox/fancybox.css"


export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.provide('fancybox', Fancybox.bind("[data-fancybox]", {
        compact: true,
        wheel: "slide",
        defaultType: "image",
        contentDblClick: false,
        contentClick: false,
        autoFocus: false,
        Carousel: {
            Panzoom: {
            }
        },
        Images: {
            zoom: false,
        },
    }))
})