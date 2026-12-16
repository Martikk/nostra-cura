import SectionCarousel from "../components/SectionCarousel";
import { operationsImages, operationsWork } from "../content/operations";

/** Operations counterpart of Your Stories. Shows approved engagements only. */
export default function OurWork() {
 return <SectionCarousel id="work" title="OUR WORK" background={operationsImages.work} slides={operationsWork} />;
}
