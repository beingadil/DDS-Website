import manifest from "../data/image-manifest.home.json" with { type: "json" };
import { createPicture } from "../data/picture.js";

export const picture = createPicture(manifest);
