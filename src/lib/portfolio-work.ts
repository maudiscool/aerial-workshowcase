import coast from "../assets/turquoise-coast.jpg.asset.json";
import terraces from "../assets/terraces.jpg.asset.json";
import mountains from "../assets/mountain-road.jpg.asset.json";
import forest from "../assets/misty-forest.jpg.asset.json";
import outback from "../assets/australian-outback.jpg.asset.json";
import vietnam from "../assets/vietnam-terraces.jpg.asset.json";
import tea from "../assets/azores-tea-plantation.jpg.asset.json";
import waves from "../assets/azores-waves.jpg.asset.json";
import canyon from "../assets/kyrgyzstan-canyon.jpg.asset.json";
import yurts from "../assets/kyrgyzstan-yurts.jpg.asset.json";
import peaks from "../assets/kyrgyzstan-peaks.jpg.asset.json";
import river from "../assets/kyrgyzstan-river.jpg.asset.json";
import reef from "../assets/cook-reef.jpg.asset.json";
import shore from "../assets/cook-shore.jpg.asset.json";
import sandbar from "../assets/cook-sandbar.jpg.asset.json";

export type PortfolioPhoto = { src: string; alt: string; title: string; year: string; location: string };
export type PortfolioProject = { area: string; photos: PortfolioPhoto[] };

export const work: PortfolioProject[] = [
  { area: "Australia", photos: [
    { src: coast.url, title: "Lucky Bay", year: "2026", location: "Lucky Bay, WA, Australia", alt: "Turquoise waves sweeping onto a white-sand beach at Lucky Bay, WA, Australia" },
    { src: outback.url, title: "Australian Outback", year: "2024", location: "Australia", alt: "A white vehicle travelling through red Australian outback terrain" },
  ] },
  { area: "Vietnam", photos: [
    { src: terraces.url, title: "Green Terraces", year: "2025", location: "Vietnam", alt: "Overhead view of green terraced fields beside pale green water in Vietnam" },
    { src: vietnam.url, title: "Green Terraces", year: "2025", location: "Vietnam", alt: "Layered green rice terraces winding across hills in Vietnam" },
  ] },
  { area: "Kyrgyzstan", photos: [
    { src: mountains.url, title: "Mountain Passage", year: "2026", location: "Kyrgyzstan", alt: "A winding road crossing green ridges beneath layered multicoloured mountains in Kyrgyzstan" },
    { src: canyon.url, title: "Red Canyon", year: "2026", location: "Kyrgyzstan", alt: "Red eroded canyon ridges against distant mountains in Kyrgyzstan" },
    { src: yurts.url, title: "Highland Camp", year: "2026", location: "Kyrgyzstan", alt: "White yurts nestled in a green mountain valley in Kyrgyzstan" },
    { src: peaks.url, title: "Evening Peaks", year: "2026", location: "Kyrgyzstan", alt: "Warm evening light on jagged mountain peaks in Kyrgyzstan" },
    { src: river.url, title: "Valley River", year: "2026", location: "Kyrgyzstan", alt: "A turquoise river winding through a broad mountain valley in Kyrgyzstan" },
  ] },
  { area: "Azores", photos: [
    { src: forest.url, title: "Into the Mist", year: "2022", location: "Azores, Portugal", alt: "A straight corridor through dense evergreen forest disappearing into mist in the Azores, Portugal" },
    { src: tea.url, title: "Tea Plantation", year: "2022", location: "Azores, Portugal", alt: "Curving rows of a green tea plantation in the Azores, Portugal" },
    { src: waves.url, title: "Atlantic Waves", year: "2022", location: "Azores, Portugal", alt: "Foaming Atlantic waves breaking along the coast of the Azores, Portugal" },
  ] },
  { area: "Cook Islands", photos: [
    { src: reef.url, title: "Barrier Reef", year: "2024", location: "Cook Islands", alt: "Swells breaking over an outer barrier reef in front of a green mountainous island in the Cook Islands" },
    { src: shore.url, title: "Palm Shore", year: "2024", location: "Cook Islands", alt: "A lone walker on a white-sand beach between palm groves and a turquoise lagoon in the Cook Islands" },
    { src: sandbar.url, title: "The Sandbar", year: "2024", location: "Cook Islands", alt: "A rippled white sandbar meeting cyan lagoon water with a small distant islet on the horizon in the Cook Islands" },
  ] },
];

export type StoryFrame = PortfolioPhoto & { area: string };

export const storyFrames: StoryFrame[] = work.flatMap((project) =>
  project.photos.map((photo) => ({ ...photo, area: project.area })),
);

export function nextPhotoIndex(current: number, direction: number, count: number) {
  return count > 0 ? ((current + direction) % count + count) % count : 0;
}