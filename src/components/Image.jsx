import { twMerge } from "tailwind-merge";
import logo from "/src/assets/images/lazykeys_LogoAnim.webp";
import usfLogo from "/src/assets/images/experience_icons/usf_logo.webp";
import lionheartLogo from "/src/assets/images/experience_icons/lionheartstudiosllc_logo.webp";
import gflLogo from "/src/assets/images/experience_icons/gamesforlove_logo.webp";
import farsidedThumbnail from "/src/assets/images/project_thumbnails/farsided_thumb.webp"
import uphillBattleThumbnail from "/src/assets/images/project_thumbnails/uphill_battle_thumb.webp";
import thirtyMOIFThumbnail from "/src/assets/images/project_thumbnails/30MOIF_thumb.webp";
import fortuneQuellerThumbnail from "/src/assets/images/project_thumbnails/fortune_queller_thumb.webp";
import diggyDogThumbnail from "/src/assets/images/project_thumbnails/diggy_dog_thumb.webp";
import toiletTimeTravelerThumbnail from "/src/assets/images/project_thumbnails/toilet_time_traveler_thumb.webp";
import lazyLaunchIcon from "/src/assets/images/lazylaunch.webp";

export function Image({ variant = null, src, alt = "", className, ...props }) {
    return (
        <img 
            {...props}
            src={getImageSource(src)}
            alt={alt}
            className={twMerge(
                getVariantStyles(variant),
                 className
            )}
        />
    )
}

function getVariantStyles(variant) {
    switch (variant) {
        case "icon":
            return "mask-radial-at-center mask-radial-from-70% mask-radial-to-70% mask-circle min-w-14 w-14 bg-white"
        case "thumbnail":
            return "aspect-16/9 border-5 border-lk-2 rounded-br-lg rounded-tr-lg rounded-tl-lg";
        default:
            return "";
    }
}

function getImageSource(src) {
    switch (src) {
        case "lazykeys":
            return logo;
        case "usf":
            return usfLogo;
        case "lionheart":
            return lionheartLogo;
        case "gfl":
            return gflLogo;
        case "farsided":
            return farsidedThumbnail;
        case "uphillBattle":
            return uphillBattleThumbnail;
        case "30MOIF":
            return thirtyMOIFThumbnail;
        case "fortuneQueller":
            return fortuneQuellerThumbnail;
        case "diggyDog":
            return diggyDogThumbnail;
        case "toiletTimeTraveler":
            return toiletTimeTravelerThumbnail;
        case "lazyLaunch":
            return lazyLaunchIcon
    }
}