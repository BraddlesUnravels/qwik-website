# Data model — compatible typed portfolio content

## Current contract (historical context; authoritative unchanged schema: live src/content/types.ts)

- ProjectSummary: slug, path, category, title, description, featured, optional SEO priority/changeFreq, evidence tuple of two or three short strings.
- Project: core fields, introduction string, metrics, optional header images/videos, sections, technologies, optional lesson/repoUrl, related links.
- ProjectSection: title, optional paragraphs/bullets/subsections/images/videos/additionalVideos.
- ProjectSubsection: title, optional paragraphs/bullets/steps.
- ProjectImage: OptimizedImage (src, optional srcset, w/h) + alt, caption, optional fullSrc/tone.
- ProjectMedia: id, title, label, src/poster, size/duration, caption, optional loop/autoPlay.

The current catalog overrides overlapping Project fields at load time. Preserve that contract. Types cross routeLoader serialization as plain metadata; no QRL, component functions, DOM objects, promises, raw imported module objects or browser state in content.

## Proposed additive design

Names below are design defaults; Architect/Frontend may reuse an equivalent live contract rather than introducing a duplicate. Material differences require documented review. Use narrowly typed, composable optional data for actual required cases, not an arbitrary layout language.

```ts
// Shape sketch only; integrate into existing types.ts rather than replacing it.
type ProjectMobileMedia =
  | { type: "image"; image: ProjectImage }
  | { type: "video"; video: ProjectMedia };

type ProjectImageSource = OptimizedImage & { fullSrc?: string };

type ProjectResponsiveDiagram = {
  mobile: ProjectImageSource;
  desktop: ProjectImageSource;
  alt: string;
  caption: string;
  tone?: ProjectImage["tone"];
};

type ProjectImagePair = {
  desktop: ProjectImage;
  mobile: ProjectImage;
};

// Compatible additions:
// Project: imagePair?: ProjectImagePair
// ProjectSection: mobileMedia?: ProjectMobileMedia
//                 responsiveDiagram?: ProjectResponsiveDiagram
// ProjectSubsection: images?: ProjectImage[]
//                    videos?: ProjectMedia[]
//                    imageLayout?: "steps"
```

- Header pair may replace a specific header image set by authoring data; don't silently render duplicates, delete registry entries, or assume every header uses pair. Normal header uses existing path.
- Optional portrait media augments the corresponding section, not a separate unrelated region. Additional videos stay supported. Move the same video out of old display field when paired or floated.
- Responsive diagram variants share alternative text/caption so there is one authoritative explanation. Source dimensions and image URLs from actual assets; renderer picks active presentation at existing lg boundary, 1024 px.
- Ordered visual steps are a subset of subsection images; images in basic subsection render appropriately if no special layout flag. For single image, use the existing single-image path. Empty lists create no container/control; video remains separate. Use image alt/caption from approved actual media.
- Introduction remains a string; split on intentional blank-line boundaries into non-empty semantic paragraphs. Avoid splitting formatting whitespace inside one paragraph. No raw HTML or markup injection. Existing single paragraph unchanged.
- Keep metric values/labels as strings (may contain approximations or units); do not derive measurements from the text. No new count requirement; support 0–n.
- Unique project slugs and valid paths; new case studies are added only as owner-approved content, not placeholder public entries. Keep about-approach special route and final non-featured ordering.

## Affected-field constraints

This is the canonical **feature-owned** constraint inventory for the installed Spec Kit analyzer. The existing schema above is referenced background; only the affected constraints below are within 004. If the Architect confirms an equivalent live field instead of a proposed addition, update both this inventory and its implementing task citation before dispatch; do not maintain duplicate fields or change accepted intent.

| Canonical field                    | Constraint within this feature                                                                              |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `Project.metrics`                  | Required array of ProjectMetric; zero or more, accept empty.                                                |
| `ProjectMetric.label`              | Required string; display with corresponding value.                                                          |
| `ProjectMetric.value`              | Required string; preserve units/qualifiers, not parsed to numeric.                                          |
| `ProjectMetric.description`        | Optional string; omit absent description.                                                                   |
| `Project.introduction`             | Required plain string; intentional blank lines map to nonempty paragraphs.                                  |
| `Project.images`                   | Existing optional ProjectImage array; continue plain-image support.                                         |
| `Project.videos`                   | Existing optional ProjectMedia or ProjectMedia[]; preserve existing header selection behavior.              |
| `Project.imagePair`                | Proposed optional ProjectImagePair, omitted by default.                                                     |
| `ProjectImagePair.desktop`         | Required ProjectImage when pair provided.                                                                   |
| `ProjectImagePair.mobile`          | Required ProjectImage when pair provided.                                                                   |
| `ProjectSection.mobileMedia`       | Proposed optional ProjectMobileMedia; omitted by default.                                                   |
| `ProjectMobileMedia.type`          | Required discriminant, exactly image or video.                                                              |
| `ProjectMobileMedia.image`         | Required ProjectImage in image branch only; not part of video branch.                                       |
| `ProjectMobileMedia.video`         | Required ProjectMedia in video branch only; not part of image branch.                                       |
| `ProjectSection.responsiveDiagram` | Proposed optional ProjectResponsiveDiagram; omitted by default.                                             |
| `ProjectResponsiveDiagram.mobile`  | Required ProjectImageSource when diagram provided.                                                          |
| `ProjectResponsiveDiagram.desktop` | Required ProjectImageSource when diagram provided.                                                          |
| `ProjectResponsiveDiagram.alt`     | Required shared alternative text string describing equivalent content.                                      |
| `ProjectResponsiveDiagram.caption` | Required shared caption string.                                                                             |
| `ProjectResponsiveDiagram.tone`    | Optional; existing ProjectImage tone union (dark or diagram), not a new palette.                            |
| `ProjectImageSource.src`           | Required source string from verified asset.                                                                 |
| `ProjectImageSource.srcset`        | Optional responsive source-set string inherited from OptimizedImage.                                        |
| `ProjectImageSource.w`             | Required numeric intrinsic width from verified asset.                                                       |
| `ProjectImageSource.h`             | Required numeric intrinsic height from verified asset.                                                      |
| `ProjectImageSource.fullSrc`       | Optional full-size URL string; existing fallback if absent.                                                 |
| `ProjectSubsection.images`         | Proposed optional ProjectImage array; empty renders nothing.                                                |
| `ProjectSubsection.videos`         | Proposed optional ProjectMedia array; empty renders nothing.                                                |
| `ProjectSubsection.imageLayout`    | Proposed optional literal steps; absence uses ordinary image presentation, no effect on video.              |
| `ProjectSection.images`            | Existing optional ProjectImage array; preserve plain media and avoid duplicate placements.                  |
| `ProjectSection.videos`            | Existing optional ProjectMedia array; preserve controls.                                                    |
| `ProjectSection.additionalVideos`  | Existing optional ProjectMedia array; empty omits disclosure.                                               |
| `ProjectSummary.slug`              | Required unique string, matching module filename for standard projects.                                     |
| `ProjectSummary.path`              | Required string; valid existing route (new standard projects /projects/slug); no existing slug/path rename. |
| `ProjectSummary.category`          | Required string, aligned with module; catalog precedence.                                                   |
| `ProjectSummary.title`             | Required string, aligned with module; catalog precedence.                                                   |
| `ProjectSummary.description`       | Required string, aligned with module; catalog precedence.                                                   |
| `ProjectSummary.featured`          | Required boolean, aligned with module, about-approach remains false.                                        |
| `ProjectSummary.evidence`          | Required tuple of two or three supported concise strings; values qualified.                                 |
| `ProjectSummary.priority`          | Existing optional number, preserve intended SEO use.                                                        |
| `ProjectSummary.changeFreq`        | Existing optional string, preserve intended SEO use.                                                        |
| `Project.related`                  | Required array of label/href records; may be empty, real valid destinations only.                           |
| `Project.repoUrl`                  | Optional string; omit when no verified owner-approved public repository.                                    |

Existing ProjectImage and ProjectMedia metadata itself is unchanged and canonical in live types.ts; T019/T020 inspect actual values against that type and verify all affected real assets as required by FR-005. No new media metadata constraints or copied parallel registry are introduced.

No persistence migration, network schema, authentication or server API change. Do not alter project loading or SEO generation unless a live contract issue prevents specified new case study integration; resolve within the smallest reviewed change.
